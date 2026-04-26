const express = require('express');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const db = require('../database');
const { authMiddleware, requireRole, requirePermission, getUserPermissions, upload, MAX_SIZE_MB } = require('./middleware');

// ── Nhân viên ──────────────────────────────────────────────────────────────────

function getEmployeeIdOfUser(userId) {
  const row = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(userId);
  return row ? row.employee_id : null;
}

// GET /api/employees/me
router.get('/employees/me', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user || !user.employee_id) {
      return res.status(404).json({ success: false, message: 'Tài khoản chưa được liên kết với nhân viên' });
    }
    const employee = db.prepare(`
      SELECT e.*, d.name AS department_name, p.name AS position_name
      FROM employees e
      LEFT JOIN departments d ON d.id = e.department_id
      LEFT JOIN positions p ON p.id = e.position_id
      WHERE e.id = ?
    `).get(user.employee_id);
    if (!employee) return res.status(404).json({ success: false, message: 'Không tìm thấy hồ sơ nhân viên' });
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/employees
router.get('/employees', authMiddleware, (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    const canView = isAdmin || perms.includes('employees.view') || perms.includes('employees.manage');
    if (!canView) return res.status(403).json({ success: false, message: 'Bạn không có quyền xem danh sách nhân viên' });

    const { search } = req.query;
    const today = new Date().toISOString().split('T')[0];
    const params = [];

    let deptFilter = '';
    if (!isAdmin) {
      const userRow = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
      const emp = userRow?.employee_id ? db.prepare('SELECT department_id FROM employees WHERE id = ?').get(userRow.employee_id) : null;
      if (emp?.department_id) { deptFilter = ` AND e.department_id = ${emp.department_id}`; }
    }

    let query = `
      SELECT e.id, e.code, e.full_name, e.gender, e.birth_date, e.id_card,
             e.phone, e.email, e.address, e.start_date, e.status, e.avatar_url, e.created_at,
             d.name AS department_name, p.name AS position_name,
             CASE
               WHEN e.status = 'active' AND NOT EXISTS (
                 SELECT 1 FROM contracts c
                 WHERE c.employee_id = e.id AND c.status != 'terminated'
                   AND (c.end_date IS NULL OR c.end_date >= '${today}')
               ) AND EXISTS (SELECT 1 FROM contracts c2 WHERE c2.employee_id = e.id)
               THEN 1 ELSE 0
             END AS contract_expired_warning
      FROM employees e
      LEFT JOIN departments d ON d.id = e.department_id
      LEFT JOIN positions p ON p.id = e.position_id
      WHERE 1=1${deptFilter}
    `;
    if (search) {
      query += ' AND (e.full_name LIKE ? OR e.code LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY e.id';
    res.json({ success: true, data: db.prepare(query).all(...params) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/employees/:id
router.get('/employees/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  try {
    if (req.user.role !== 'admin') {
      const empId = getEmployeeIdOfUser(req.user.userId);
      if (!empId || String(empId) !== String(id)) {
        return res.status(403).json({ success: false, message: 'Bạn không có quyền xem hồ sơ này' });
      }
    }
    const employee = db.prepare(`
      SELECT e.*, d.name AS department_name, p.name AS position_name
      FROM employees e
      LEFT JOIN departments d ON d.id = e.department_id
      LEFT JOIN positions p ON p.id = e.position_id
      WHERE e.id = ?
    `).get(id);
    if (!employee) return res.status(404).json({ success: false, message: 'Không tìm thấy nhân viên' });
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/employees
router.post('/employees', authMiddleware, requireRole('admin'), (req, res) => {
  const { code, full_name, gender, birth_date, id_card, phone, email, address,
          department_id, position_id, start_date, status, avatar_url, username, password } = req.body;
  if (!code || !full_name) return res.status(400).json({ success: false, message: 'code và full_name là bắt buộc' });
  if (!username || !password) return res.status(400).json({ success: false, message: 'username và password tài khoản là bắt buộc' });
  try {
    if (db.prepare('SELECT id FROM employees WHERE code = ?').get(code)) {
      return res.status(409).json({ success: false, message: 'Mã nhân viên đã tồn tại', field: 'code' });
    }
    if (db.prepare('SELECT id FROM users WHERE username = ?').get(username)) {
      return res.status(409).json({ success: false, message: 'Tên đăng nhập đã tồn tại', field: 'username' });
    }
    const empId = db.transaction(() => {
      const r = db.prepare(`
        INSERT INTO employees (code, full_name, gender, birth_date, id_card, phone, email, address,
          department_id, position_id, start_date, status, avatar_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(code, full_name, gender || null, birth_date || null, id_card || null,
             phone || null, email || null, address || null,
             department_id || null, position_id || null, start_date || null, status || 'active', avatar_url || null);
      db.prepare('INSERT INTO users (username, password_hash, email, role, employee_id) VALUES (?, ?, ?, ?, ?)')
        .run(username, bcrypt.hashSync(password, 10), email || null, 'user', r.lastInsertRowid);
      return r.lastInsertRowid;
    })();
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM employees WHERE id = ?').get(empId) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/employees/:id
router.put('/employees/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  try {
    if (!db.prepare('SELECT id FROM employees WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy nhân viên' });
    }
    const isAdmin = req.user.role === 'admin';
    if (!isAdmin) {
      const empId = getEmployeeIdOfUser(req.user.userId);
      if (!empId || String(empId) !== String(id)) {
        return res.status(403).json({ success: false, message: 'Bạn không có quyền cập nhật hồ sơ này' });
      }
    }
    const fields = [], values = [];
    const allowedAdmin = ['code','full_name','gender','birth_date','id_card','phone','email','address','department_id','position_id','start_date','status','avatar_url'];
    const allowedUser = ['phone','address','email'];
    const allowed = isAdmin ? allowedAdmin : allowedUser;
    for (const field of allowed) {
      if (req.body[field] !== undefined) {
        if (field === 'code') {
          if (db.prepare('SELECT id FROM employees WHERE code = ? AND id != ?').get(req.body.code, id)) {
            return res.status(409).json({ success: false, message: 'Mã nhân viên đã tồn tại', field: 'code' });
          }
        }
        fields.push(`${field} = ?`);
        values.push(req.body[field]);
      }
    }
    if (fields.length === 0) return res.status(400).json({ success: false, message: 'Không có trường nào để cập nhật' });
    values.push(id);
    db.prepare(`UPDATE employees SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    res.json({ success: true, data: db.prepare('SELECT * FROM employees WHERE id = ?').get(id) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/employees/:id
router.delete('/employees/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  try {
    if (!db.prepare('SELECT id FROM employees WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy nhân viên' });
    }
    db.transaction(() => {
      db.prepare('DELETE FROM users WHERE employee_id = ?').run(id);
      db.prepare('DELETE FROM employees WHERE id = ?').run(id);
    })();
    res.json({ success: true, message: 'Xóa nhân viên và tài khoản liên kết thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Phòng ban & chức vụ ────────────────────────────────────────────────────────

// GET /api/departments
router.get('/departments', authMiddleware, requireRole('admin'), (_req, res) => {
  try {
    const departments = db.prepare(`
      SELECT d.id, d.code, d.name, d.description, d.created_at,
             COUNT(e.id) AS employee_count
      FROM departments d
      LEFT JOIN employees e ON e.department_id = d.id AND e.status = 'active'
      GROUP BY d.id ORDER BY d.id
    `).all();
    res.json({ success: true, data: departments });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/departments
router.post('/departments', authMiddleware, requireRole('admin'), (req, res) => {
  const { code, name, description } = req.body;
  if (!code || !name) return res.status(400).json({ success: false, message: 'code và name là bắt buộc' });
  try {
    if (db.prepare('SELECT id FROM departments WHERE code = ?').get(code)) {
      return res.status(409).json({ success: false, message: 'Mã phòng ban đã tồn tại', field: 'code' });
    }
    const result = db.prepare('INSERT INTO departments (code, name, description) VALUES (?, ?, ?)').run(code, name, description || null);
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM departments WHERE id = ?').get(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/departments/:id
router.put('/departments/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const { code, name, description } = req.body;
  try {
    if (!db.prepare('SELECT id FROM departments WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phòng ban' });
    }
    const fields = [], values = [];
    if (code !== undefined) {
      if (db.prepare('SELECT id FROM departments WHERE code = ? AND id != ?').get(code, id)) {
        return res.status(409).json({ success: false, message: 'Mã phòng ban đã tồn tại', field: 'code' });
      }
      fields.push('code = ?'); values.push(code);
    }
    if (name !== undefined) { fields.push('name = ?'); values.push(name); }
    if (description !== undefined) { fields.push('description = ?'); values.push(description); }
    if (fields.length === 0) return res.status(400).json({ success: false, message: 'Không có trường nào để cập nhật' });
    values.push(id);
    db.prepare(`UPDATE departments SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    res.json({ success: true, data: db.prepare('SELECT * FROM departments WHERE id = ?').get(id) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/departments/:id
router.delete('/departments/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  try {
    if (!db.prepare('SELECT id FROM departments WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phòng ban' });
    }
    const { cnt } = db.prepare("SELECT COUNT(*) AS cnt FROM employees WHERE department_id = ? AND status = 'active'").get(id);
    if (cnt > 0) return res.status(409).json({ success: false, message: 'Phòng ban còn nhân viên, không thể xóa' });
    db.prepare('DELETE FROM departments WHERE id = ?').run(id);
    res.json({ success: true, message: 'Xóa phòng ban thành công' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/departments/:id/positions
router.get('/departments/:id/positions', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  try {
    if (!db.prepare('SELECT id FROM departments WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phòng ban' });
    }
    res.json({ success: true, data: db.prepare('SELECT * FROM positions WHERE department_id = ? ORDER BY id').all(id) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/departments/:id/positions
router.post('/departments/:id/positions', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'name là bắt buộc' });
  try {
    if (!db.prepare('SELECT id FROM departments WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phòng ban' });
    }
    const result = db.prepare('INSERT INTO positions (name, department_id) VALUES (?, ?)').run(name, id);
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM positions WHERE id = ?').get(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/departments/:id/positions/:posId
router.delete('/departments/:id/positions/:posId', authMiddleware, requireRole('admin'), (req, res) => {
  const { posId } = req.params;
  try {
    const pos = db.prepare('SELECT id FROM positions WHERE id = ?').get(posId);
    if (!pos) return res.status(404).json({ success: false, message: 'Không tìm thấy chức vụ' });
    const inUse = db.prepare('SELECT id FROM employees WHERE position_id = ? LIMIT 1').get(posId);
    if (inUse) return res.status(400).json({ success: false, message: 'Không thể xóa chức vụ đang có nhân viên' });
    db.prepare('DELETE FROM positions WHERE id = ?').run(posId);
    res.json({ success: true, message: 'Đã xóa chức vụ' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/search?q=... — tìm kiếm nhân viên
router.get('/search', authMiddleware, requireRole('admin'), (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 1) return res.json({ success: true, data: [] });
  try {
    const keyword = `%${q.trim()}%`;
    const employees = db.prepare(`
      SELECT e.id, e.code, e.full_name, e.email, e.status,
             d.name AS department_name, p.name AS position_name
      FROM employees e
      LEFT JOIN departments d ON e.department_id = d.id
      LEFT JOIN positions p ON e.position_id = p.id
      WHERE e.full_name LIKE ? OR e.code LIKE ? OR e.email LIKE ?
      LIMIT 8
    `).all(keyword, keyword, keyword);
    res.json({ success: true, data: employees });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Yêu cầu đổi thông tin cá nhân ─────────────────────────────────────────────

// GET /api/profile-requests — admin xem tất cả, nhân viên chỉ xem của mình
router.get('/profile-requests', authMiddleware, (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const rows = db.prepare(`
        SELECT r.*, e.full_name, e.code AS employee_code, u.username AS requested_by_name
        FROM profile_change_requests r
        JOIN employees e ON r.employee_id = e.id
        JOIN users u ON r.requested_by = u.id
        ORDER BY r.created_at DESC
      `).all();
      return res.json({ success: true, data: rows });
    }
    // nhân viên chỉ xem của mình
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.json({ success: true, data: [] });
    const rows = db.prepare(`
      SELECT r.* FROM profile_change_requests r
      WHERE r.employee_id = ? ORDER BY r.created_at DESC
    `).all(user.employee_id);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/profile-requests — nhân viên gửi yêu cầu đổi thông tin
router.post('/profile-requests', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.status(400).json({ success: false, message: 'Tài khoản chưa liên kết nhân viên' });
    const emp = db.prepare('SELECT * FROM employees WHERE id = ?').get(user.employee_id);
    if (!emp) return res.status(404).json({ success: false, message: 'Không tìm thấy nhân viên' });

    const ALLOWED_FIELDS = {
      full_name: 'Họ tên',
      birth_date: 'Ngày sinh',
      phone: 'Số điện thoại',
      email: 'Email',
      address: 'Địa chỉ',
      id_card: 'CMND/CCCD',
    };

    const { field_name, new_value, note } = req.body;
    if (!field_name || !new_value) return res.status(400).json({ success: false, message: 'Thiếu thông tin' });
    if (!ALLOWED_FIELDS[field_name]) return res.status(400).json({ success: false, message: 'Trường không được phép thay đổi' });

    // Kiểm tra đã có yêu cầu pending cho field này chưa
    const existing = db.prepare(`
      SELECT id FROM profile_change_requests
      WHERE employee_id = ? AND field_name = ? AND status = 'pending'
    `).get(user.employee_id, field_name);
    if (existing) return res.status(400).json({ success: false, message: `Đã có yêu cầu đổi "${ALLOWED_FIELDS[field_name]}" đang chờ duyệt` });

    const old_value = emp[field_name] || '';
    if (old_value === new_value.trim()) return res.status(400).json({ success: false, message: 'Giá trị mới giống giá trị hiện tại' });

    const result = db.prepare(`
      INSERT INTO profile_change_requests (employee_id, requested_by, field_name, old_value, new_value, note)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(user.employee_id, req.user.userId, field_name, old_value, new_value.trim(), note || null);

    res.status(201).json({ success: true, message: 'Đã gửi yêu cầu, chờ admin duyệt', data: { id: result.lastInsertRowid } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/profile-requests/:id/approve — admin duyệt
router.put('/profile-requests/:id/approve', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const req_row = db.prepare('SELECT * FROM profile_change_requests WHERE id = ?').get(req.params.id);
    if (!req_row) return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu' });
    if (req_row.status !== 'pending') return res.status(400).json({ success: false, message: 'Yêu cầu đã được xử lý' });

    const SAFE_FIELDS = ['full_name','birth_date','phone','email','address','id_card'];
    if (!SAFE_FIELDS.includes(req_row.field_name)) {
      return res.status(400).json({ success: false, message: 'Trường không hợp lệ' });
    }

    db.transaction(() => {
      db.prepare(`UPDATE employees SET ${req_row.field_name} = ? WHERE id = ?`).run(req_row.new_value, req_row.employee_id);
      db.prepare(`UPDATE profile_change_requests SET status='approved', reviewed_by=?, reviewed_at=datetime('now') WHERE id=?`).run(req.user.userId, req_row.id);
    })();

    res.json({ success: true, message: 'Đã duyệt và cập nhật thông tin' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/profile-requests/:id/reject — admin từ chối
router.put('/profile-requests/:id/reject', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const req_row = db.prepare('SELECT * FROM profile_change_requests WHERE id = ?').get(req.params.id);
    if (!req_row) return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu' });
    if (req_row.status !== 'pending') return res.status(400).json({ success: false, message: 'Yêu cầu đã được xử lý' });
    db.prepare(`UPDATE profile_change_requests SET status='rejected', reviewed_by=?, reviewed_at=datetime('now') WHERE id=?`).run(req.user.userId, req_row.id);
    res.json({ success: true, message: 'Đã từ chối yêu cầu' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Avatar ─────────────────────────────────────────────────────────────────────

// POST /api/avatar/upload — nhân viên upload ảnh đại diện (chờ duyệt)
router.post('/avatar/upload', authMiddleware, (req, res) => {
  upload.single('avatar')(req, res, (err) => {
    if (err instanceof require('multer').MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ success: false, message: `File quá lớn, tối đa ${MAX_SIZE_MB}MB` });
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: 'Không có file được upload' });

    try {
      const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
      if (!user?.employee_id) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ success: false, message: 'Tài khoản chưa liên kết nhân viên' });
      }

      // Hủy yêu cầu avatar cũ đang pending (nếu có) và xóa file tạm
      const oldReq = db.prepare(`SELECT avatar_path FROM avatar_requests WHERE employee_id = ? AND status = 'pending'`).get(user.employee_id);
      if (oldReq) {
        const oldPath = path.join(__dirname, '..', 'public', oldReq.avatar_path);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        db.prepare(`DELETE FROM avatar_requests WHERE employee_id = ? AND status = 'pending'`).run(user.employee_id);
      }

      const avatarPath = `/uploads/${req.file.filename}`;
      db.prepare(`INSERT INTO avatar_requests (employee_id, requested_by, avatar_path) VALUES (?, ?, ?)`).run(user.employee_id, req.user.userId, avatarPath);

      res.json({ success: true, message: 'Đã gửi ảnh đại diện, chờ admin duyệt', data: { preview: avatarPath } });
    } catch (e) {
      if (req.file) fs.unlinkSync(req.file.path);
      res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
    }
  });
});

// GET /api/avatar/requests — admin xem danh sách yêu cầu avatar
router.get('/avatar/requests', authMiddleware, requireRole('admin'), (_req, res) => {
  try {
    const rows = db.prepare(`
      SELECT ar.*, e.full_name, e.code AS employee_code, e.avatar_url AS current_avatar
      FROM avatar_requests ar
      JOIN employees e ON ar.employee_id = e.id
      ORDER BY ar.created_at DESC
    `).all();
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/avatar/requests/:id/approve — admin duyệt avatar
router.put('/avatar/requests/:id/approve', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM avatar_requests WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu' });
    if (row.status !== 'pending') return res.status(400).json({ success: false, message: 'Yêu cầu đã được xử lý' });

    db.transaction(() => {
      db.prepare('UPDATE employees SET avatar_url = ? WHERE id = ?').run(row.avatar_path, row.employee_id);
      db.prepare(`UPDATE avatar_requests SET status='approved', reviewed_by=?, reviewed_at=datetime('now') WHERE id=?`).run(req.user.userId, row.id);
    })();

    res.json({ success: true, message: 'Đã duyệt ảnh đại diện' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/avatar/requests/:id/reject — admin từ chối avatar
router.put('/avatar/requests/:id/reject', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM avatar_requests WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu' });
    if (row.status !== 'pending') return res.status(400).json({ success: false, message: 'Yêu cầu đã được xử lý' });

    // Xóa file ảnh bị từ chối
    const filePath = path.join(__dirname, '..', 'public', row.avatar_path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    db.prepare(`UPDATE avatar_requests SET status='rejected', reviewed_by=?, reviewed_at=datetime('now') WHERE id=?`).run(req.user.userId, row.id);
    res.json({ success: true, message: 'Đã từ chối ảnh đại diện' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

module.exports = router;
