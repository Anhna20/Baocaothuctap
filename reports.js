const express = require('express');
const router = express.Router();
const db = require('../database');
const { authMiddleware, requireRole, requirePermission, getUserPermissions } = require('./middleware');

// ── Báo cáo & thống kê ─────────────────────────────────────────────────────────

// GET /api/reports/dashboard
router.get('/reports/dashboard', authMiddleware, (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    if (!isAdmin && !perms.includes('reports.view'))
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xem báo cáo' });
    const { total_employees } = db.prepare("SELECT COUNT(*) AS total_employees FROM employees WHERE status = 'active'").get();
    const employees_by_department = db.prepare(`
      SELECT d.id AS department_id, d.name AS department_name, COUNT(e.id) AS employee_count
      FROM departments d
      LEFT JOIN employees e ON e.department_id = d.id AND e.status = 'active'
      GROUP BY d.id, d.name ORDER BY d.name ASC
    `).all();
    const { pending_leaves } = db.prepare("SELECT COUNT(*) AS pending_leaves FROM leaves WHERE status = 'pending'").get();
    const today = new Date().toISOString().slice(0, 10);
    const in30Days = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const { expiring_contracts_count } = db.prepare(`SELECT COUNT(*) AS expiring_contracts_count FROM contracts WHERE status = 'active' AND end_date IS NOT NULL AND end_date BETWEEN ? AND ?`).get(today, in30Days);
    return res.json({ success: true, data: { total_employees, employees_by_department, pending_leaves, expiring_contracts_count } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/reports/attendance
router.get('/reports/attendance', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({ success: false, message: 'Thiếu tham số bắt buộc: startDate, endDate (YYYY-MM-DD)' });
    }
    const records = db.prepare(`SELECT a.*, e.full_name, e.code AS employee_code FROM attendance a JOIN employees e ON a.employee_id = e.id WHERE a.work_date BETWEEN ? AND ? ORDER BY a.work_date ASC, e.full_name ASC`).all(startDate, endDate);
    return res.json({ success: true, data: records });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/reports/payroll-summary
router.get('/reports/payroll-summary', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { month, year } = req.query;
    if (!month || !year) {
      return res.status(400).json({ success: false, message: 'Thiếu tham số bắt buộc: month, year' });
    }
    const records = db.prepare(`SELECT p.*, e.full_name, e.code AS employee_code FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE p.month = ? AND p.year = ? ORDER BY e.full_name ASC`).all(Number(month), Number(year));
    const total_net_salary = records.reduce((sum, r) => sum + (r.net_salary || 0), 0);
    return res.json({ success: true, data: { month: Number(month), year: Number(year), total_net_salary, total_employees_paid: records.length, records } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/reports/expiring-contracts
router.get('/reports/expiring-contracts', authMiddleware, requireRole('admin'), (_req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const in30Days = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const records = db.prepare(`SELECT c.*, e.full_name, e.code AS employee_code FROM contracts c JOIN employees e ON c.employee_id = e.id WHERE c.status = 'active' AND c.end_date IS NOT NULL AND c.end_date BETWEEN ? AND ? ORDER BY c.end_date ASC`).all(today, in30Days);
    return res.json({ success: true, data: records });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Announcements ──────────────────────────────────────────────────────────────

// GET /api/announcements
router.get('/announcements', authMiddleware, (req, res) => {
  const userId = req.user.userId;
  // Tìm phòng ban qua users.employee_id → employees.department_id
  const empRes = db.prepare('SELECT e.department_id FROM users u LEFT JOIN employees e ON u.employee_id = e.id WHERE u.id = ?').get(userId);
  const deptId = empRes?.department_id || null;

  // Lấy bảng tin: toàn công ty hoặc đúng phòng ban, chưa hết hạn
  const rows = db.prepare(`
    SELECT a.*,
      u.username AS created_by_name,
      d.name AS target_dept_name,
      CASE WHEN r.user_id IS NOT NULL THEN 1 ELSE 0 END AS is_read,
      (SELECT COUNT(*) FROM announcement_reads WHERE announcement_id = a.id) AS read_count,
      (SELECT COUNT(*) FROM users) AS total_users
    FROM announcements a
    LEFT JOIN users u ON a.created_by = u.id
    LEFT JOIN departments d ON a.target_dept = d.id
    LEFT JOIN announcement_reads r ON r.announcement_id = a.id AND r.user_id = ?
    WHERE (a.target_dept IS NULL OR a.target_dept = ?)
      AND (a.expires_at IS NULL OR a.expires_at >= date('now'))
    ORDER BY a.is_pinned DESC, a.created_at DESC
  `).all(userId, deptId);
  res.json({ success: true, data: rows });
});

// POST /api/announcements — admin hoặc có quyền announcements.manage
router.post('/announcements', authMiddleware, (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const perms = getUserPermissions(req.user.userId);
  if (!isAdmin && !perms.includes('announcements.manage'))
    return res.status(403).json({ success: false, message: 'Bạn không có quyền đăng bảng tin' });
  const { title, content, priority = 'normal', category = 'general', target_dept = null, is_pinned = 0, expires_at = null } = req.body;
  if (!title?.trim() || !content?.trim()) return res.status(400).json({ success: false, message: 'Tiêu đề và nội dung là bắt buộc' });
  const result = db.prepare(
    'INSERT INTO announcements (title, content, priority, category, target_dept, is_pinned, expires_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(title.trim(), content.trim(), priority, category, target_dept || null, is_pinned ? 1 : 0, expires_at || null, req.user.userId);
  res.status(201).json({ success: true, data: db.prepare('SELECT * FROM announcements WHERE id = ?').get(result.lastInsertRowid) });
});

// PUT /api/announcements/:id — admin hoặc có quyền announcements.manage
router.put('/announcements/:id', authMiddleware, (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const perms = getUserPermissions(req.user.userId);
  if (!isAdmin && !perms.includes('announcements.manage'))
    return res.status(403).json({ success: false, message: 'Bạn không có quyền sửa bảng tin' });
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM announcements WHERE id = ?').get(id)) return res.status(404).json({ success: false, message: 'Không tìm thấy bảng tin' });
  const { title, content, priority, category, target_dept, is_pinned, expires_at } = req.body;
  const fields = [], values = [];
  if (title     !== undefined) { fields.push('title = ?');       values.push(title.trim()); }
  if (content   !== undefined) { fields.push('content = ?');     values.push(content.trim()); }
  if (priority  !== undefined) { fields.push('priority = ?');    values.push(priority); }
  if (category  !== undefined) { fields.push('category = ?');    values.push(category); }
  if (target_dept !== undefined){ fields.push('target_dept = ?');values.push(target_dept || null); }
  if (is_pinned !== undefined) { fields.push('is_pinned = ?');   values.push(is_pinned ? 1 : 0); }
  if (expires_at !== undefined){ fields.push('expires_at = ?');  values.push(expires_at || null); }
  if (!fields.length) return res.status(400).json({ success: false, message: 'Không có dữ liệu cập nhật' });
  db.prepare(`UPDATE announcements SET ${fields.join(', ')} WHERE id = ?`).run(...values, id);
  res.json({ success: true, data: db.prepare('SELECT * FROM announcements WHERE id = ?').get(id) });
});

// DELETE /api/announcements/:id — admin hoặc có quyền announcements.manage
router.delete('/announcements/:id', authMiddleware, (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const perms = getUserPermissions(req.user.userId);
  if (!isAdmin && !perms.includes('announcements.manage'))
    return res.status(403).json({ success: false, message: 'Bạn không có quyền xóa bảng tin' });
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM announcements WHERE id = ?').get(id)) return res.status(404).json({ success: false, message: 'Không tìm thấy bảng tin' });
  db.prepare('DELETE FROM announcements WHERE id = ?').run(id);
  res.json({ success: true });
});

// POST /api/announcements/:id/read — đánh dấu đã đọc
router.post('/announcements/:id/read', authMiddleware, (req, res) => {
  const { id } = req.params;
  db.prepare('INSERT OR IGNORE INTO announcement_reads (announcement_id, user_id) VALUES (?, ?)').run(id, req.user.userId);
  res.json({ success: true });
});

// GET /api/announcements/:id/readers — admin xem ai đã đọc
router.get('/announcements/:id/readers', authMiddleware, requireRole('admin'), (req, res) => {
  const rows = db.prepare(`
    SELECT u.username, u.id AS user_id, r.read_at
    FROM announcement_reads r JOIN users u ON r.user_id = u.id
    WHERE r.announcement_id = ?
    ORDER BY r.read_at DESC
  `).all(req.params.id);
  res.json({ success: true, data: rows });
});

module.exports = router;
