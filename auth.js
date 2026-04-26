const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const db = require('../database');
const { authMiddleware, requireRole } = require('./middleware');

// GET /api/auth/status — kiểm tra hệ thống đã setup chưa
router.get('/auth/status', (req, res) => {
  const needsSetup = !!db.getSetupToken();
  res.json({ success: true, needsSetup });
});
router.post('/auth/setup', (req, res) => {
  const { token, username, password } = req.body;
  if (!token || !username || !password)
    return res.status(400).json({ success: false, message: 'Thiếu token, username hoặc password' });
  const setupToken = db.getSetupToken();
  if (!setupToken)
    return res.status(403).json({ success: false, message: 'Hệ thống đã được khởi tạo hoặc setup token không còn hiệu lực' });
  if (token !== setupToken)
    return res.status(403).json({ success: false, message: 'Setup token không đúng' });
  if (password.length < 8)
    return res.status(400).json({ success: false, message: 'Mật khẩu phải có ít nhất 8 ký tự' });
  try {
    db.prepare('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)').run(username, bcrypt.hashSync(password, 10), 'admin');
    db.clearSetupToken();
    console.log(`\n✓ Tài khoản admin "${username}" đã được tạo thành công.\n`);
    res.json({ success: true, message: `Tài khoản admin "${username}" đã được tạo. Vui lòng đăng nhập.` });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi tạo tài khoản: ' + err.message });
  }
});

// ── Auth ───────────────────────────────────────────────────────────────────────

// POST /api/auth/login
router.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Vui lòng nhập tên đăng nhập và mật khẩu' });
  }
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
  }
  const token = jwt.sign({ userId: user.id, role: user.role, tv: user.token_version || 0 }, process.env.JWT_SECRET, { expiresIn: '8h' });
  const hasSQ = !!db.prepare('SELECT id FROM security_questions WHERE user_id = ?').get(user.id);
  let permissions = [];
  if (user.role !== 'admin') {
    try { permissions = JSON.parse(user.permissions || '[]'); } catch { permissions = []; }
  }
  return res.json({ success: true, token, role: user.role, userId: user.id, username: user.username, hasSecurityQuestion: hasSQ, permissions });
});

// POST /api/auth/logout
router.post('/auth/logout', authMiddleware, (_req, res) => {
  return res.json({ success: true, message: 'Đăng xuất thành công' });
});

// GET /api/auth/security-question?username=...  — lấy câu hỏi bảo mật
router.get('/auth/security-question', (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ success: false, message: 'Vui lòng nhập tên đăng nhập' });
  const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (!user) return res.status(404).json({ success: false, message: 'Tài khoản không tồn tại' });
  const sq = db.prepare('SELECT question FROM security_questions WHERE user_id = ?').get(user.id);
  if (!sq) return res.status(404).json({ success: false, message: 'Tài khoản chưa thiết lập câu hỏi bảo mật. Vui lòng liên hệ quản trị viên.' });
  return res.json({ success: true, question: sq.question });
});

// POST /api/auth/reset-password  — xác minh câu trả lời rồi đổi mật khẩu
router.post('/auth/reset-password', (req, res) => {
  const { username, securityAnswer, newPassword } = req.body;
  if (!username || !securityAnswer || !newPassword) {
    return res.status(400).json({ success: false, message: 'Vui lòng điền đầy đủ thông tin' });
  }
  const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (!user) return res.status(404).json({ success: false, message: 'Tài khoản không tồn tại' });
  const sq = db.prepare('SELECT answer_hash FROM security_questions WHERE user_id = ?').get(user.id);
  if (!sq) return res.status(400).json({ success: false, message: 'Tài khoản chưa thiết lập câu hỏi bảo mật' });
  if (!bcrypt.compareSync(securityAnswer.trim().toLowerCase(), sq.answer_hash)) {
    return res.status(401).json({ success: false, message: 'Câu trả lời bảo mật không đúng' });
  }
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(bcrypt.hashSync(newPassword, 10), user.id);
  return res.json({ success: true, message: 'Đặt lại mật khẩu thành công' });
});

// POST /api/auth/security-question  — thiết lập câu hỏi bảo mật (cần đăng nhập)
router.post('/auth/security-question', authMiddleware, (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ success: false, message: 'Vui lòng nhập câu hỏi và câu trả lời' });
  }
  const answerHash = bcrypt.hashSync(answer.trim().toLowerCase(), 10);
  const existing = db.prepare('SELECT id FROM security_questions WHERE user_id = ?').get(req.user.userId);
  if (existing) {
    db.prepare('UPDATE security_questions SET question = ?, answer_hash = ? WHERE user_id = ?')
      .run(question, answerHash, req.user.userId);
  } else {
    db.prepare('INSERT INTO security_questions (user_id, question, answer_hash) VALUES (?, ?, ?)')
      .run(req.user.userId, question, answerHash);
  }
  return res.json({ success: true, message: 'Thiết lập câu hỏi bảo mật thành công' });
});

// ── Users ──────────────────────────────────────────────────────────────────────

// GET /api/users
router.get('/users', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const users = db.prepare(`
      SELECT u.id, u.username, u.email, u.role, u.employee_id, u.created_at, u.permissions,
             e.full_name AS employee_name, e.code AS employee_code
      FROM users u
      LEFT JOIN employees e ON e.id = u.employee_id
      ORDER BY u.id
    `).all();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/users
router.post('/users', authMiddleware, requireRole('admin'), (req, res) => {
  const { username, password, email, role, employee_id } = req.body;
  if (!username || !password || !role) {
    return res.status(400).json({ success: false, message: 'username, password và role là bắt buộc' });
  }
  if (!['admin', 'user'].includes(role)) {
    return res.status(400).json({ success: false, message: 'role phải là "admin" hoặc "user"', field: 'role' });
  }
  try {
    if (db.prepare('SELECT id FROM users WHERE username = ?').get(username)) {
      return res.status(409).json({ success: false, message: 'Username đã tồn tại', field: 'username' });
    }
    const result = db.prepare(
      'INSERT INTO users (username, password_hash, email, role, employee_id) VALUES (?, ?, ?, ?, ?)'
    ).run(username, bcrypt.hashSync(password, 10), email || null, role, employee_id || null);
    const newUser = db.prepare('SELECT id, username, email, role, employee_id, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: newUser });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/users/:id
router.put('/users/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const { username, email, role, employee_id, password } = req.body;
  if (role !== undefined && !['admin', 'user'].includes(role)) {
    return res.status(400).json({ success: false, message: 'role phải là "admin" hoặc "user"', field: 'role' });
  }
  try {
    const target = db.prepare('SELECT id, username, role FROM users WHERE id = ?').get(id);
    if (!target) return res.status(404).json({ success: false, message: 'Không tìm thấy tài khoản' });

    // Bảo vệ admin gốc: chỉ admin gốc mới được tự sửa mình
    if (target.username === 'admin' && req.user.userId !== parseInt(id, 10)) {
      return res.status(403).json({ success: false, message: 'Không thể chỉnh sửa tài khoản admin gốc' });
    }

    if (username !== undefined) {
      if (req.user.userId !== parseInt(id, 10)) {
        return res.status(403).json({ success: false, message: 'Chỉ có thể đổi tên đăng nhập của chính mình' });
      }
      if (db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').get(username, id)) {
        return res.status(409).json({ success: false, message: 'Tên đăng nhập đã tồn tại', field: 'username' });
      }
    }

    const fields = [], values = [];
    if (username !== undefined)    { fields.push('username = ?');     values.push(username); }
    if (email !== undefined)       { fields.push('email = ?');        values.push(email); }
    if (employee_id !== undefined) { fields.push('employee_id = ?');  values.push(employee_id || null); }
    if (password)                  { fields.push('password_hash = ?');values.push(bcrypt.hashSync(password, 10)); }

    // Đổi role → tăng token_version để force logout
    if (role !== undefined && role !== target.role) {
      fields.push('role = ?');          values.push(role);
      fields.push('token_version = token_version + 1');
    }

    if (fields.length === 0) return res.status(400).json({ success: false, message: 'Không có trường nào để cập nhật' });
    values.push(id);
    db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    const updated = db.prepare('SELECT id, username, email, role, employee_id, created_at FROM users WHERE id = ?').get(id);
    res.json({ success: true, data: updated, roleChanged: role !== undefined && role !== target.role });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/users/:id
router.delete('/users/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  if (req.user.userId === parseInt(id, 10)) {
    return res.status(400).json({ success: false, message: 'Không thể xóa chính mình' });
  }
  try {
    const target = db.prepare('SELECT username FROM users WHERE id = ?').get(id);
    if (!target) return res.status(404).json({ success: false, message: 'Không tìm thấy tài khoản' });
    if (target.username === 'admin') return res.status(403).json({ success: false, message: 'Không thể xóa tài khoản admin gốc' });
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.json({ success: true, message: 'Xóa tài khoản thành công' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/users/:id/reset-password — admin đổi mật khẩu user
router.post('/users/:id/reset-password', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const { newPassword } = req.body;
  if (!newPassword) return res.status(400).json({ success: false, message: 'Vui lòng nhập mật khẩu mới' });
  try {
    const target = db.prepare('SELECT username, role FROM users WHERE id = ?').get(id);
    if (!target) return res.status(404).json({ success: false, message: 'Không tìm thấy tài khoản' });
    // Admin thứ cấp không được đổi mật khẩu của admin gốc hoặc admin khác
    const requester = db.prepare('SELECT username FROM users WHERE id = ?').get(req.user.userId);
    if (target.role === 'admin' && requester?.username !== 'admin') {
      return res.status(403).json({ success: false, message: 'Không thể đổi mật khẩu của quản trị viên khác' });
    }
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(bcrypt.hashSync(newPassword, 10), id);
    res.json({ success: true, message: 'Đặt lại mật khẩu thành công' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/users/:id/permissions — admin set permissions cho user
router.put('/users/:id/permissions', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const { permissions } = req.body;
  if (!Array.isArray(permissions)) return res.status(400).json({ success: false, message: 'permissions phải là mảng' });
  const user = db.prepare('SELECT id, role FROM users WHERE id = ?').get(id);
  if (!user) return res.status(404).json({ success: false, message: 'Không tìm thấy tài khoản' });
  if (user.role === 'admin') return res.status(400).json({ success: false, message: 'Admin luôn có toàn quyền' });
  db.prepare('UPDATE users SET permissions = ? WHERE id = ?').run(JSON.stringify(permissions), id);
  res.json({ success: true, message: 'Đã cập nhật quyền' });
});

module.exports = router;
