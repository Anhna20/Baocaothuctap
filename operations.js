const express = require('express');
const router = express.Router();
const db = require('../database');
const { authMiddleware, requireRole, requirePermission, getUserPermissions } = require('./middleware');

// ── Helper functions ───────────────────────────────────────────────────────────

function calcWorkHours(checkIn, checkOut) {
  if (!checkIn || !checkOut) return null;
  const [h1, m1] = checkIn.split(':').map(Number);
  const [h2, m2] = checkOut.split(':').map(Number);
  const totalMin = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (totalMin <= 0) return null;
  return Math.round(totalMin / 60 * 100) / 100;
}

function computeContractStatus(contract) {
  if (contract.status === 'terminated') return 'terminated';
  if (contract.end_date && contract.end_date < new Date().toISOString().split('T')[0]) return 'expired';
  return 'active';
}

// Lấy ca áp dụng cho nhân viên: ưu tiên ca theo phòng ban, fallback về ca mặc định
function getShiftForEmployee(employeeId) {
  const emp = db.prepare('SELECT department_id FROM employees WHERE id = ?').get(employeeId);
  if (!emp) return null;
  if (emp.department_id) {
    const deptShift = db.prepare(`SELECT * FROM work_shifts WHERE department_id = ? ORDER BY id DESC LIMIT 1`).get(emp.department_id);
    if (deptShift) return deptShift;
  }
  return db.prepare(`SELECT * FROM work_shifts WHERE is_default = 1 ORDER BY id DESC LIMIT 1`).get() || null;
}

// ── Chấm công ──────────────────────────────────────────────────────────────────

// GET /api/attendance
router.get('/attendance', authMiddleware, (req, res) => {
  try {
    const { employeeId, month, year } = req.query;
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    const canViewDept = isAdmin || perms.includes('attendance.view') || perms.includes('attendance.manage');

    const userRow = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    const myEmpId = userRow?.employee_id;

    // Không có quyền xem phòng → chỉ xem của mình
    if (!canViewDept) {
      if (!myEmpId) return res.json({ success: true, data: [], summary: {} });
      if (employeeId && String(employeeId) !== String(myEmpId))
        return res.status(403).json({ success: false, message: 'Bạn không có quyền xem chấm công này' });
    }

    let query = `SELECT a.*, e.full_name, e.code AS employee_code FROM attendance a JOIN employees e ON a.employee_id = e.id WHERE 1=1`;
    const params = [];

    if (!canViewDept) {
      query += ' AND a.employee_id = ?'; params.push(myEmpId);
    } else if (!isAdmin && myEmpId) {
      // Có quyền view dept → lọc theo phòng ban
      const myEmp = db.prepare('SELECT department_id FROM employees WHERE id = ?').get(myEmpId);
      if (myEmp?.department_id) { query += ' AND e.department_id = ?'; params.push(myEmp.department_id); }
      if (employeeId) { query += ' AND a.employee_id = ?'; params.push(Number(employeeId)); }
    } else {
      if (employeeId) { query += ' AND a.employee_id = ?'; params.push(Number(employeeId)); }
    }

    if (month) { query += " AND strftime('%m', a.work_date) = ?"; params.push(String(month).padStart(2, '0')); }
    if (year)  { query += " AND strftime('%Y', a.work_date) = ?"; params.push(String(year)); }
    query += ' ORDER BY a.work_date DESC';
    const records = db.prepare(query).all(...params);
    const summary = {
      present_days: records.filter(r => r.status === 'present').length,
      late_days:    records.filter(r => r.status === 'late').length,
      absent_days:  records.filter(r => r.status === 'absent').length,
      holiday_days: records.filter(r => r.status === 'holiday').length,
      total: records.length,
    };
    return res.json({ success: true, data: records, summary });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/attendance
router.post('/attendance', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employee_id, work_date, check_in, check_out, status, note } = req.body;
    if (!employee_id || !work_date || !status) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc: employee_id, work_date, status' });
    }
    if (check_in && check_out) {
      const [h1, m1] = check_in.split(':').map(Number);
      const [h2, m2] = check_out.split(':').map(Number);
      if ((h2 * 60 + m2) <= (h1 * 60 + m1)) {
        return res.status(400).json({ success: false, message: 'Giờ ra phải sau giờ vào', field: 'check_out' });
      }
    }
    if (!db.prepare('SELECT id FROM employees WHERE id = ?').get(employee_id)) {
      return res.status(404).json({ success: false, message: 'Nhân viên không tồn tại' });
    }
    if (db.prepare('SELECT id FROM attendance WHERE employee_id = ? AND work_date = ?').get(employee_id, work_date)) {
      return res.status(409).json({ success: false, message: 'Đã có bản ghi chấm công cho nhân viên này trong ngày đã chọn' });
    }
    const result = db.prepare(`
      INSERT INTO attendance (employee_id, work_date, check_in, check_out, work_hours, status, note)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(employee_id, work_date, check_in || null, check_out || null, calcWorkHours(check_in, check_out), status, note || null);
    return res.status(201).json({ success: true, data: db.prepare('SELECT * FROM attendance WHERE id = ?').get(result.lastInsertRowid) });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/attendance/today — trạng thái check-in/out hôm nay của nhân viên
router.get('/attendance/today', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.json({ success: true, data: null, records: [], shifts: [] });
    const empId = user.employee_id;
    const today = new Date().toISOString().split('T')[0];

    // Tất cả bản ghi hôm nay
    const records = db.prepare(`
      SELECT a.*, s.name AS shift_name, s.check_in_time AS shift_start, s.check_out_time AS shift_end
      FROM attendance a LEFT JOIN work_shifts s ON a.shift_id = s.id
      WHERE a.employee_id = ? AND a.work_date = ?
      ORDER BY a.check_in ASC
    `).all(empId, today);

    // Ca áp dụng cho nhân viên
    const emp = db.prepare('SELECT department_id FROM employees WHERE id = ?').get(empId);
    let shifts = [];
    if (emp?.department_id) {
      shifts = db.prepare('SELECT * FROM work_shifts WHERE department_id = ? ORDER BY check_in_time ASC').all(emp.department_id);
    }
    if (!shifts.length) {
      shifts = db.prepare('SELECT * FROM work_shifts WHERE department_id IS NULL ORDER BY check_in_time ASC').all();
    }

    // Backward compat: data = bản ghi mở gần nhất (chưa check-out)
    const openRecord = records.find(r => r.check_in && !r.check_out) || records[records.length - 1] || null;
    res.json({ success: true, data: openRecord, records, shifts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/attendance/:id
router.get('/attendance/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const record = db.prepare(`SELECT a.*, e.full_name, e.code AS employee_code FROM attendance a JOIN employees e ON a.employee_id = e.id WHERE a.id = ?`).get(req.params.id);
    if (!record) return res.status(404).json({ success: false, message: 'Không tìm thấy bản ghi' });
    return res.json({ success: true, data: record });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/attendance/:id
router.put('/attendance/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { id } = req.params;
    const { check_in, check_out, status, note } = req.body;
    const record = db.prepare('SELECT * FROM attendance WHERE id = ?').get(id);
    if (!record) return res.status(404).json({ success: false, message: 'Bản ghi chấm công không tồn tại' });
    const newCheckIn = check_in !== undefined ? check_in : record.check_in;
    const newCheckOut = check_out !== undefined ? check_out : record.check_out;
    if (newCheckIn && newCheckOut) {
      const [h1, m1] = newCheckIn.split(':').map(Number);
      const [h2, m2] = newCheckOut.split(':').map(Number);
      if ((h2 * 60 + m2) <= (h1 * 60 + m1)) {
        return res.status(400).json({ success: false, message: 'Giờ ra phải sau giờ vào', field: 'check_out' });
      }
    }
    db.prepare(`UPDATE attendance SET check_in = ?, check_out = ?, work_hours = ?, status = ?, note = ? WHERE id = ?`)
      .run(newCheckIn || null, newCheckOut || null, calcWorkHours(newCheckIn, newCheckOut),
           status !== undefined ? status : record.status, note !== undefined ? note : record.note, id);
    return res.json({ success: true, data: db.prepare('SELECT * FROM attendance WHERE id = ?').get(id) });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/attendance/checkin — nhân viên tự check-in
router.post('/attendance/checkin', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.status(400).json({ success: false, message: 'Tài khoản chưa liên kết nhân viên' });
    const empId = user.employee_id;
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const checkInTime = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

    // Lấy tất cả ca áp dụng cho nhân viên này (ca phòng ban ưu tiên, fallback toàn công ty)
    const emp = db.prepare('SELECT department_id FROM employees WHERE id = ?').get(empId);
    let shifts = [];
    if (emp?.department_id) {
      shifts = db.prepare('SELECT * FROM work_shifts WHERE department_id = ? ORDER BY check_in_time ASC').all(emp.department_id);
    }
    if (!shifts.length) {
      shifts = db.prepare('SELECT * FROM work_shifts WHERE department_id IS NULL ORDER BY check_in_time ASC').all();
    }

    if (!shifts.length) {
      return res.status(400).json({ success: false, message: 'Chưa có ca làm việc nào được cấu hình. Vui lòng liên hệ admin để thiết lập ca làm việc trước khi check-in.' });
    }

    // Tìm ca phù hợp: giờ check-in nằm trong [shift_start - 10min, ...]
    // Ưu tiên ca gần nhất chưa check-in
    const EARLY_WINDOW = 10; // cho phép vào sớm tối đa 10 phút
    let matchedShift = null;
    let minDiff = Infinity;

    for (const shift of shifts) {
      const [sh, sm] = shift.check_in_time.split(':').map(Number);
      const shiftStartMin = sh * 60 + sm;
      const diff = nowMin - shiftStartMin; // dương = trễ, âm = sớm

      // Chỉ match nếu không sớm quá 10 phút (diff >= -EARLY_WINDOW)
      if (diff < -EARLY_WINDOW) continue;

      // Chưa check-in ca này hôm nay
      const existing = db.prepare('SELECT * FROM attendance WHERE employee_id = ? AND work_date = ? AND shift_id = ?').get(empId, today, shift.id);
      if (existing?.check_in) continue;

      // Chọn ca có diff nhỏ nhất (gần nhất)
      if (Math.abs(diff) < minDiff) {
        minDiff = Math.abs(diff);
        matchedShift = shift;
      }
    }

    if (!matchedShift) {
      return res.status(400).json({ success: false, message: 'Không tìm thấy ca phù hợp với giờ hiện tại, hoặc bạn đã check-in tất cả ca hôm nay' });
    }

    const [sh, sm] = matchedShift.check_in_time.split(':').map(Number);
    const shiftStartMin = sh * 60 + sm;
    const lateMin = nowMin - shiftStartMin;
    const status = lateMin > (matchedShift.late_threshold ?? 15) ? 'late' : 'present';

    const result = db.prepare('INSERT INTO attendance (employee_id, work_date, check_in, status, shift_id) VALUES (?, ?, ?, ?, ?)')
      .run(empId, today, checkInTime, status, matchedShift.id);

    res.status(201).json({
      success: true,
      data: db.prepare('SELECT * FROM attendance WHERE id = ?').get(result.lastInsertRowid),
      status,
      shift_name: matchedShift.name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/attendance/checkout — nhân viên tự check-out
router.post('/attendance/checkout', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.status(400).json({ success: false, message: 'Tài khoản chưa liên kết nhân viên' });
    const empId = user.employee_id;
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const checkOutTime = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

    // Tìm bản ghi đã check-in nhưng chưa check-out hôm nay
    const openRecords = db.prepare(`
      SELECT a.*, s.check_out_time AS shift_end, s.name AS shift_name
      FROM attendance a
      LEFT JOIN work_shifts s ON a.shift_id = s.id
      WHERE a.employee_id = ? AND a.work_date = ? AND a.check_in IS NOT NULL AND a.check_out IS NULL
      ORDER BY a.check_in ASC
    `).all(empId, today);

    if (!openRecords.length) return res.status(400).json({ success: false, message: 'Bạn chưa check-in hoặc đã check-out tất cả ca hôm nay' });

    // Tìm ca đang mở phù hợp nhất (ca có giờ kết thúc gần nhất với giờ hiện tại)
    let targetRecord = openRecords[0];
    if (openRecords.length > 1) {
      // Nếu nhiều ca mở, chọn ca có check_out_time gần nowMin nhất
      let minDiff = Infinity;
      for (const r of openRecords) {
        if (!r.shift_end) { targetRecord = r; break; }
        const [eh, em] = r.shift_end.split(':').map(Number);
        const diff = Math.abs(nowMin - (eh * 60 + em));
        if (diff < minDiff) { minDiff = diff; targetRecord = r; }
      }
    }

    // Không cho check-out sớm hơn giờ kết thúc ca
    if (targetRecord.shift_end) {
      const [eh, em] = targetRecord.shift_end.split(':').map(Number);
      const shiftEndMin = eh * 60 + em;
      if (nowMin < shiftEndMin) {
        const remaining = shiftEndMin - nowMin;
        return res.status(400).json({
          success: false,
          message: `Chưa đến giờ kết thúc ca${targetRecord.shift_name ? ' ' + targetRecord.shift_name : ''}. Còn ${remaining} phút nữa (${targetRecord.shift_end})`,
        });
      }
    }

    if (targetRecord.check_in && checkOutTime <= targetRecord.check_in) {
      return res.status(400).json({ success: false, message: 'Giờ check-out phải sau giờ check-in' });
    }

    const workHours = calcWorkHours(targetRecord.check_in, checkOutTime);
    db.prepare('UPDATE attendance SET check_out = ?, work_hours = ? WHERE id = ?').run(checkOutTime, workHours, targetRecord.id);

    res.json({
      success: true,
      data: db.prepare('SELECT * FROM attendance WHERE id = ?').get(targetRecord.id),
      shift_name: targetRecord.shift_name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Nghỉ phép ──────────────────────────────────────────────────────────────────

// GET /api/leaves
router.get('/leaves', authMiddleware, (req, res) => {
  try {
    const { status, employeeId } = req.query;
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    const canView = isAdmin || perms.includes('leaves.view') || perms.includes('leaves.approve');
    if (!canView) return res.status(403).json({ success: false, message: 'Bạn không có quyền xem nghỉ phép' });

    let query = `SELECT l.*, e.full_name, e.code AS employee_code FROM leaves l JOIN employees e ON l.employee_id = e.id WHERE 1=1`;
    const params = [];

    // Không phải admin → lọc theo phòng ban
    if (!isAdmin) {
      const userRow = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
      const myEmp = userRow?.employee_id ? db.prepare('SELECT department_id FROM employees WHERE id = ?').get(userRow.employee_id) : null;
      if (myEmp?.department_id) { query += ' AND e.department_id = ?'; params.push(myEmp.department_id); }
    }

    if (status) { query += ' AND l.status = ?'; params.push(status); }
    if (employeeId) { query += ' AND l.employee_id = ?'; params.push(Number(employeeId)); }
    query += ' ORDER BY l.created_at DESC';
    return res.json({ success: true, data: db.prepare(query).all(...params) });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/leaves/my
router.get('/leaves/my', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user || !user.employee_id) return res.json({ success: true, data: [] });
    const leaves = db.prepare(`
      SELECT l.*, e.full_name, e.code AS employee_code
      FROM leaves l JOIN employees e ON l.employee_id = e.id
      WHERE l.employee_id = ? ORDER BY l.created_at DESC
    `).all(user.employee_id);
    return res.json({ success: true, data: leaves });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/leaves
router.post('/leaves', authMiddleware, (req, res) => {
  try {
    const { leave_type, start_date, end_date, reason } = req.body;
    if (!leave_type || !start_date || !end_date) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc: leave_type, start_date, end_date' });
    }
    if (end_date < start_date) {
      return res.status(400).json({ success: false, message: 'Ngày kết thúc phải sau ngày bắt đầu', field: 'end_date' });
    }
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user || !user.employee_id) {
      return res.status(400).json({ success: false, message: 'Tài khoản chưa được liên kết với nhân viên' });
    }
    const result = db.prepare(`INSERT INTO leaves (employee_id, leave_type, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, 'pending')`)
      .run(user.employee_id, leave_type, start_date, end_date, reason || null);
    const leave = db.prepare(`SELECT l.*, e.full_name, e.code AS employee_code FROM leaves l JOIN employees e ON l.employee_id = e.id WHERE l.id = ?`).get(result.lastInsertRowid);
    return res.status(201).json({ success: true, data: leave });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/leaves/:id/approve
router.put('/leaves/:id/approve', authMiddleware, (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    if (!isAdmin && !perms.includes('leaves.approve'))
      return res.status(403).json({ success: false, message: 'Bạn không có quyền duyệt nghỉ phép' });
    const { id } = req.params;
    if (!db.prepare('SELECT id FROM leaves WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Đơn nghỉ phép không tồn tại' });
    }
    db.prepare(`UPDATE leaves SET status = 'approved', reviewed_by = ?, reviewed_at = datetime('now') WHERE id = ?`).run(req.user.userId, id);
    const updated = db.prepare(`SELECT l.*, e.full_name, e.code AS employee_code FROM leaves l JOIN employees e ON l.employee_id = e.id WHERE l.id = ?`).get(id);
    return res.json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/leaves/:id/reject
router.put('/leaves/:id/reject', authMiddleware, (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    if (!isAdmin && !perms.includes('leaves.approve'))
      return res.status(403).json({ success: false, message: 'Bạn không có quyền từ chối nghỉ phép' });
    const { id } = req.params;
    if (!db.prepare('SELECT id FROM leaves WHERE id = ?').get(id)) {
      return res.status(404).json({ success: false, message: 'Đơn nghỉ phép không tồn tại' });
    }
    db.prepare(`UPDATE leaves SET status = 'rejected', reviewed_by = ?, reviewed_at = datetime('now') WHERE id = ?`).run(req.user.userId, id);
    const updated = db.prepare(`SELECT l.*, e.full_name, e.code AS employee_code FROM leaves l JOIN employees e ON l.employee_id = e.id WHERE l.id = ?`).get(id);
    return res.json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Hợp đồng ───────────────────────────────────────────────────────────────────

// GET /api/contracts
router.get('/contracts', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { status, employeeId } = req.query;
    let query = `SELECT c.*, e.full_name, e.code AS employee_code, e.status AS employee_status FROM contracts c JOIN employees e ON c.employee_id = e.id WHERE 1=1`;
    const params = [];
    if (employeeId) { query += ' AND c.employee_id = ?'; params.push(Number(employeeId)); }
    query += ' ORDER BY c.created_at DESC';
    let contracts = db.prepare(query).all(...params).map(c => ({ ...c, status: computeContractStatus(c) }));
    if (status) contracts = contracts.filter(c => c.status === status);
    return res.json({ success: true, data: contracts });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/contracts
router.post('/contracts', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { code, employee_id, contract_type, start_date, end_date, salary_base,
            allowances, payment_method, payment_day, signed_at, signed_by, attachment_url, note } = req.body;
    if (!code || !employee_id || !contract_type || !start_date || !salary_base) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc: code, employee_id, contract_type, start_date, salary_base' });
    }
    if (end_date && end_date <= start_date) {
      return res.status(400).json({ success: false, message: 'Ngày kết thúc phải sau ngày bắt đầu', field: 'end_date' });
    }
    if (db.prepare('SELECT id FROM contracts WHERE code = ?').get(code)) {
      return res.status(409).json({ success: false, message: 'Mã hợp đồng đã tồn tại', field: 'code' });
    }
    const result = db.prepare(`
      INSERT INTO contracts (code, employee_id, contract_type, start_date, end_date, salary_base,
        allowances, payment_method, payment_day, signed_at, signed_by, attachment_url, note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(code, Number(employee_id), contract_type, start_date, end_date || null, Number(salary_base),
           Number(allowances) || 0, payment_method || 'Chuyển khoản', payment_day ? Number(payment_day) : 5,
           signed_at || null, signed_by || null, attachment_url || null, note || null);
    const contract = db.prepare(`SELECT c.*, e.full_name, e.code AS employee_code FROM contracts c JOIN employees e ON c.employee_id = e.id WHERE c.id = ?`).get(result.lastInsertRowid);
    return res.status(201).json({ success: true, data: { ...contract, status: computeContractStatus(contract) } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/contracts/:id
router.get('/contracts/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const contract = db.prepare(`SELECT c.*, e.full_name, e.code AS employee_code FROM contracts c JOIN employees e ON c.employee_id = e.id WHERE c.id = ?`).get(req.params.id);
    if (!contract) return res.status(404).json({ success: false, message: 'Hợp đồng không tồn tại' });
    return res.json({ success: true, data: { ...contract, status: computeContractStatus(contract) } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/contracts/:id
router.put('/contracts/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { id } = req.params;
    const contract = db.prepare('SELECT * FROM contracts WHERE id = ?').get(id);
    if (!contract) return res.status(404).json({ success: false, message: 'Hợp đồng không tồn tại' });
    const { code, employee_id, contract_type, start_date, end_date, salary_base, status,
            allowances, payment_method, payment_day, signed_at, signed_by, attachment_url, note } = req.body;
    const newStartDate = start_date ?? contract.start_date;
    const newEndDate = end_date !== undefined ? (end_date || null) : contract.end_date;
    if (newEndDate && newStartDate && newEndDate <= newStartDate) {
      return res.status(400).json({ success: false, message: 'Ngày kết thúc phải sau ngày bắt đầu', field: 'end_date' });
    }
    db.prepare(`UPDATE contracts SET code=?, employee_id=?, contract_type=?, start_date=?, end_date=?,
      salary_base=?, status=?, allowances=?, payment_method=?, payment_day=?,
      signed_at=?, signed_by=?, attachment_url=?, note=? WHERE id=?`)
      .run(code ?? contract.code,
           employee_id ? Number(employee_id) : contract.employee_id,
           contract_type ?? contract.contract_type,
           newStartDate, newEndDate,
           salary_base !== undefined ? Number(salary_base) : contract.salary_base,
           status ?? contract.status,
           allowances !== undefined ? Number(allowances) : (contract.allowances || 0),
           payment_method !== undefined ? payment_method : (contract.payment_method || 'Chuyển khoản'),
           payment_day !== undefined ? Number(payment_day) : (contract.payment_day || 5),
           signed_at !== undefined ? signed_at : contract.signed_at,
           signed_by !== undefined ? signed_by : contract.signed_by,
           attachment_url !== undefined ? attachment_url : contract.attachment_url,
           note !== undefined ? (note || null) : contract.note,
           id);
    const updated = db.prepare(`SELECT c.*, e.full_name, e.code AS employee_code FROM contracts c JOIN employees e ON c.employee_id = e.id WHERE c.id = ?`).get(id);
    return res.json({ success: true, data: { ...updated, status: computeContractStatus(updated) } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/contracts/active-by-employee/:employeeId — lấy hợp đồng active của nhân viên
router.get('/contracts/active-by-employee/:employeeId', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employeeId } = req.params;
    const today = new Date().toISOString().split('T')[0];
    // Lấy hợp đồng đang còn hiệu lực (chưa terminated, chưa hết hạn)
    const contract = db.prepare(`
      SELECT * FROM contracts
      WHERE employee_id = ?
        AND (status IS NULL OR status != 'terminated')
        AND (end_date IS NULL OR end_date >= ?)
      ORDER BY start_date DESC
      LIMIT 1
    `).get(Number(employeeId), today);
    if (!contract) return res.json({ success: true, data: null });
    return res.json({ success: true, data: { ...contract, status: computeContractStatus(contract) } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/contracts/:id/renew — gia hạn hợp đồng
router.post('/contracts/:id/renew', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { id } = req.params;
    const old = db.prepare('SELECT * FROM contracts WHERE id = ?').get(id);
    if (!old) return res.status(404).json({ success: false, message: 'Hợp đồng không tồn tại' });

    const { contract_type, end_date, salary_base, allowances, start_date } = req.body;
    if (!start_date) return res.status(400).json({ success: false, message: 'Vui lòng chọn ngày bắt đầu hợp đồng mới' });
    const newType = contract_type || old.contract_type;
    if (newType !== 'indefinite' && !end_date) {
      return res.status(400).json({ success: false, message: 'Hợp đồng có thời hạn phải có ngày kết thúc', field: 'end_date' });
    }
    if (end_date && end_date <= start_date) {
      return res.status(400).json({ success: false, message: 'Ngày kết thúc phải sau ngày bắt đầu', field: 'end_date' });
    }

    // Sinh số HĐ mới: bỏ đuôi -Rn nếu có rồi thêm -R{n+1}
    const baseCode = old.code.replace(/-R\d+$/, '');
    const existing = db.prepare("SELECT code FROM contracts WHERE code LIKE ?").all(`${baseCode}-R%`);
    const newCode = `${baseCode}-R${existing.length + 1}`;
    if (db.prepare('SELECT id FROM contracts WHERE code = ?').get(newCode)) {
      return res.status(409).json({ success: false, message: `Mã hợp đồng ${newCode} đã tồn tại` });
    }

    db.transaction(() => {
      db.prepare("UPDATE contracts SET status = 'expired' WHERE id = ?").run(id);
      db.prepare(`
        INSERT INTO contracts (code, employee_id, contract_type, start_date, end_date,
          salary_base, allowances, payment_method, payment_day,
          signed_by, signed_at, attachment_url, note)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)
      `).run(
        newCode, old.employee_id, newType, start_date,
        newType === 'indefinite' ? null : (end_date || null),
        salary_base !== undefined ? Number(salary_base) : old.salary_base,
        allowances !== undefined ? Number(allowances) : (old.allowances || 0),
        old.payment_method || 'Chuyển khoản',
        old.payment_day || 5,
        old.signed_by || null,
        old.attachment_url || null,
        old.note || null
      );
    })();

    const newContract = db.prepare(`
      SELECT c.*, e.full_name, e.code AS employee_code
      FROM contracts c JOIN employees e ON c.employee_id = e.id
      WHERE c.code = ?
    `).get(newCode);
    return res.status(201).json({ success: true, data: { ...newContract, status: computeContractStatus(newContract) } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Bảng lương ─────────────────────────────────────────────────────────────────

// GET /api/payroll
router.get('/payroll', authMiddleware, (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const perms = getUserPermissions(req.user.userId);
    const canView = isAdmin || perms.includes('payroll.view') || perms.includes('payroll.manage');
    if (!canView) return res.status(403).json({ success: false, message: 'Bạn không có quyền xem bảng lương' });

    const { month, year } = req.query;
    let query = `SELECT p.*, e.full_name, e.code AS employee_code FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE 1=1`;
    const params = [];

    if (!isAdmin) {
      const userRow = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
      const myEmp = userRow?.employee_id ? db.prepare('SELECT department_id FROM employees WHERE id = ?').get(userRow.employee_id) : null;
      if (myEmp?.department_id) { query += ' AND e.department_id = ?'; params.push(myEmp.department_id); }
    }

    if (month) { query += ' AND p.month = ?'; params.push(Number(month)); }
    if (year)  { query += ' AND p.year = ?';  params.push(Number(year)); }
    query += ' ORDER BY p.year DESC, p.month DESC, e.full_name ASC';
    const records = db.prepare(query).all(...params);
    const total_net_salary = records.reduce((s, r) => s + (r.net_salary || 0), 0);
    return res.json({ success: true, data: records, total_net_salary });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/payroll/my
router.get('/payroll/my', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user || !user.employee_id) return res.json({ success: true, data: [] });
    const { month, year } = req.query;
    let query = `SELECT p.*, e.full_name, e.code AS employee_code FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE p.employee_id = ?`;
    const params = [user.employee_id];
    if (month) { query += ' AND p.month = ?'; params.push(Number(month)); }
    if (year) { query += ' AND p.year = ?'; params.push(Number(year)); }
    query += ' ORDER BY p.year DESC, p.month DESC';
    return res.json({ success: true, data: db.prepare(query).all(...params) });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/payroll
router.post('/payroll', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employee_id, month, year, salary_base, allowances, deductions, work_days, note } = req.body;
    if (!employee_id || !month || !year || salary_base === undefined || salary_base === null) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc: employee_id, month, year, salary_base' });
    }
    if (!db.prepare('SELECT id FROM employees WHERE id = ?').get(Number(employee_id))) {
      return res.status(404).json({ success: false, message: 'Nhân viên không tồn tại' });
    }
    // Lương thực nhận = lương cơ bản + phụ cấp - khấu trừ
    const net_salary = Number(salary_base) + (Number(allowances) || 0) - (Number(deductions) || 0);
    // Không cho nhập lương thấp hơn lương trong hợp đồng
    const today = new Date().toISOString().split('T')[0];
    const activeContract = db.prepare(`
      SELECT salary_base FROM contracts
      WHERE employee_id = ? AND (status IS NULL OR status != 'terminated')
        AND (end_date IS NULL OR end_date >= ?)
      ORDER BY start_date DESC LIMIT 1
    `).get(Number(employee_id), today);
    if (activeContract && Number(salary_base) < activeContract.salary_base) {
      return res.status(400).json({
        success: false,
        message: `Lương cơ bản (${Number(salary_base).toLocaleString('vi-VN')} đ) không được thấp hơn lương hợp đồng (${Number(activeContract.salary_base).toLocaleString('vi-VN')} đ)`,
        field: 'salary_base',
      });
    }
    const existing = db.prepare('SELECT id FROM payroll WHERE employee_id = ? AND month = ? AND year = ?').get(Number(employee_id), Number(month), Number(year));
    let recordId;
    if (existing) {
      db.prepare(`UPDATE payroll SET salary_base=?, allowances=?, deductions=?, net_salary=?, work_days=?, note=? WHERE employee_id=? AND month=? AND year=?`)
        .run(Number(salary_base), Number(allowances)||0, Number(deductions)||0, net_salary,
             work_days !== undefined ? Number(work_days) : null, note || null,
             Number(employee_id), Number(month), Number(year));
      recordId = existing.id;
    } else {
      const result = db.prepare(`INSERT INTO payroll (employee_id, month, year, salary_base, allowances, deductions, net_salary, work_days, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(Number(employee_id), Number(month), Number(year), Number(salary_base),
             Number(allowances)||0, Number(deductions)||0, net_salary,
             work_days !== undefined ? Number(work_days) : null, note || null);
      recordId = result.lastInsertRowid;
    }
    const record = db.prepare(`SELECT p.*, e.full_name, e.code AS employee_code FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE p.id = ?`).get(recordId);
    return res.status(existing ? 200 : 201).json({ success: true, data: record });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/payroll/auto-generate — tạo bảng lương tự động cho tháng/năm chỉ định
router.post('/payroll/auto-generate', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { month, year } = req.body;
    if (!month || !year) {
      return res.status(400).json({ success: false, message: 'Vui lòng cung cấp month và year' });
    }
    const today = new Date().toISOString().split('T')[0];
    // Lấy tất cả nhân viên active có hợp đồng còn hiệu lực
    const eligible = db.prepare(`
      SELECT e.id AS employee_id, c.salary_base, COALESCE(c.allowances, 0) AS allowances
      FROM employees e
      JOIN contracts c ON c.employee_id = e.id
      WHERE e.status = 'active'
        AND c.status = 'active'
        AND (c.end_date IS NULL OR c.end_date >= ?)
      GROUP BY e.id
      HAVING c.start_date = MAX(c.start_date)
    `).all(today);

    let created = 0, updated = 0;
    const insertPayroll = db.prepare(`
      INSERT INTO payroll (employee_id, month, year, salary_base, allowances, deductions, net_salary, work_days, note)
      VALUES (?, ?, ?, ?, ?, 0, ?, NULL, 'Tạo tự động từ hợp đồng')
    `);
    const updatePayroll = db.prepare(`
      UPDATE payroll SET salary_base = ?, allowances = ?,
        net_salary = salary_base + allowances - deductions,
        note = 'Cập nhật tự động từ hợp đồng'
      WHERE employee_id = ? AND month = ? AND year = ?
    `);
    const checkExisting = db.prepare('SELECT id FROM payroll WHERE employee_id = ? AND month = ? AND year = ?');

    db.transaction(() => {
      for (const row of eligible) {
        const exists = checkExisting.get(row.employee_id, Number(month), Number(year));
        if (exists) {
          updatePayroll.run(row.salary_base, row.allowances, row.employee_id, Number(month), Number(year));
          updated++;
        } else {
          insertPayroll.run(row.employee_id, Number(month), Number(year), row.salary_base, row.allowances, row.salary_base + row.allowances);
          created++;
        }
      }
    })();

    const parts = [];
    if (created) parts.push(`tạo mới ${created}`);
    if (updated) parts.push(`cập nhật ${updated}`);
    return res.json({
      success: true,
      message: `Hoàn tất: ${parts.join(', ')} bảng lương`,
      created, updated,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Ca làm việc ────────────────────────────────────────────────────────────────

// GET /api/shifts
router.get('/shifts', authMiddleware, requireRole('admin'), (_req, res) => {
  try {
    const rows = db.prepare(`
      SELECT s.*, d.name AS department_name
      FROM work_shifts s
      LEFT JOIN departments d ON s.department_id = d.id
      ORDER BY s.is_default DESC, s.id ASC
    `).all();
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/shifts
router.post('/shifts', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { name, check_in_time, check_out_time, late_threshold, department_id, is_default } = req.body;
    if (!name || !check_in_time || !check_out_time) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin: name, check_in_time, check_out_time' });
    }
    // Nếu đặt làm mặc định thì bỏ mặc định của ca cũ (cùng scope)
    if (is_default) {
      db.prepare(`UPDATE work_shifts SET is_default = 0 WHERE department_id IS ? AND is_default = 1`).run(department_id || null);
    }
    const result = db.prepare(`INSERT INTO work_shifts (name, check_in_time, check_out_time, late_threshold, department_id, is_default) VALUES (?, ?, ?, ?, ?, ?)`)
      .run(name, check_in_time, check_out_time, late_threshold ?? 15, department_id || null, is_default ? 1 : 0);
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM work_shifts WHERE id = ?').get(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// PUT /api/shifts/:id
router.put('/shifts/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { id } = req.params;
    const shift = db.prepare('SELECT * FROM work_shifts WHERE id = ?').get(id);
    if (!shift) return res.status(404).json({ success: false, message: 'Không tìm thấy ca làm việc' });
    const { name, check_in_time, check_out_time, late_threshold, department_id, is_default } = req.body;
    if (is_default) {
      const deptId = department_id !== undefined ? (department_id || null) : shift.department_id;
      db.prepare(`UPDATE work_shifts SET is_default = 0 WHERE department_id IS ? AND is_default = 1 AND id != ?`).run(deptId, id);
    }
    db.prepare(`UPDATE work_shifts SET name=?, check_in_time=?, check_out_time=?, late_threshold=?, department_id=?, is_default=? WHERE id=?`)
      .run(
        name ?? shift.name,
        check_in_time ?? shift.check_in_time,
        check_out_time ?? shift.check_out_time,
        late_threshold ?? shift.late_threshold,
        department_id !== undefined ? (department_id || null) : shift.department_id,
        is_default !== undefined ? (is_default ? 1 : 0) : shift.is_default,
        id
      );
    res.json({ success: true, data: db.prepare('SELECT * FROM work_shifts WHERE id = ?').get(id) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/shifts/:id
router.delete('/shifts/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const shift = db.prepare('SELECT * FROM work_shifts WHERE id = ?').get(req.params.id);
    if (!shift) return res.status(404).json({ success: false, message: 'Không tìm thấy ca làm việc' });
    if (shift.is_default) return res.status(400).json({ success: false, message: 'Không thể xóa ca mặc định' });
    db.prepare('DELETE FROM work_shifts WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: 'Đã xóa ca làm việc' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/shifts/my — ca áp dụng cho nhân viên đang đăng nhập
router.get('/shifts/my', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT employee_id FROM users WHERE id = ?').get(req.user.userId);
    if (!user?.employee_id) return res.json({ success: true, data: null });
    const shift = getShiftForEmployee(user.employee_id);
    res.json({ success: true, data: shift });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// ── Lịch sử lương ──────────────────────────────────────────────────────────────

// GET /api/salary-history/:employeeId — lịch sử lương của nhân viên
router.get('/salary-history/:employeeId', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employeeId } = req.params;
    const rows = db.prepare(`
      SELECT sh.*, e.full_name, e.code AS employee_code, u.username AS created_by_name
      FROM salary_history sh
      JOIN employees e ON sh.employee_id = e.id
      LEFT JOIN users u ON sh.created_by = u.id
      WHERE sh.employee_id = ?
      ORDER BY sh.effective_date DESC, sh.created_at DESC
    `).all(Number(employeeId));
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// GET /api/salary-history/:employeeId/current — mức lương hiện hành
router.get('/salary-history/:employeeId/current', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employeeId } = req.params;
    const today = new Date().toISOString().split('T')[0];
    // Lấy mức lương gần nhất có hiệu lực tính đến hôm nay
    const row = db.prepare(`
      SELECT sh.* FROM salary_history sh
      WHERE sh.employee_id = ? AND sh.effective_date <= ?
      ORDER BY sh.effective_date DESC, sh.created_at DESC
      LIMIT 1
    `).get(Number(employeeId), today);
    if (row) return res.json({ success: true, data: row, source: 'history' });
    // Nếu chưa có lịch sử, fallback về lương trong hợp đồng
    const contract = db.prepare(`
      SELECT * FROM contracts
      WHERE employee_id = ? AND (status IS NULL OR status != 'terminated')
        AND (end_date IS NULL OR end_date >= ?)
      ORDER BY start_date DESC LIMIT 1
    `).get(Number(employeeId), today);
    if (contract) return res.json({ success: true, data: { salary_base: contract.salary_base }, source: 'contract' });
    return res.json({ success: true, data: null, source: null });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// POST /api/salary-history — ghi nhận tăng/điều chỉnh lương
router.post('/salary-history', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const { employee_id, effective_date, salary_base, reason } = req.body;
    if (!employee_id || !effective_date || salary_base === undefined || salary_base === null) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc: employee_id, effective_date, salary_base' });
    }
    if (Number(salary_base) <= 0) {
      return res.status(400).json({ success: false, message: 'Lương cơ bản phải lớn hơn 0' });
    }
    if (!db.prepare('SELECT id FROM employees WHERE id = ?').get(Number(employee_id))) {
      return res.status(404).json({ success: false, message: 'Nhân viên không tồn tại' });
    }
    // Lương mới không được thấp hơn lương trong hợp đồng hiện tại
    const today = new Date().toISOString().split('T')[0];
    const contract = db.prepare(`
      SELECT salary_base FROM contracts
      WHERE employee_id = ? AND (status IS NULL OR status != 'terminated')
        AND (end_date IS NULL OR end_date >= ?)
      ORDER BY start_date DESC LIMIT 1
    `).get(Number(employee_id), today);
    if (contract && Number(salary_base) < contract.salary_base) {
      return res.status(400).json({
        success: false,
        message: `Lương mới (${Number(salary_base).toLocaleString('vi-VN')} đ) không được thấp hơn lương hợp đồng (${Number(contract.salary_base).toLocaleString('vi-VN')} đ)`,
        field: 'salary_base',
      });
    }
    const result = db.prepare(`
      INSERT INTO salary_history (employee_id, effective_date, salary_base, reason, created_by)
      VALUES (?, ?, ?, ?, ?)
    `).run(Number(employee_id), effective_date, Number(salary_base), reason || null, req.user.userId);
    const row = db.prepare(`
      SELECT sh.*, e.full_name, e.code AS employee_code
      FROM salary_history sh JOIN employees e ON sh.employee_id = e.id
      WHERE sh.id = ?
    `).get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: row });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

// DELETE /api/salary-history/:id — xóa bản ghi lương
router.delete('/salary-history/:id', authMiddleware, requireRole('admin'), (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM salary_history WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ success: false, message: 'Không tìm thấy bản ghi' });
    db.prepare('DELETE FROM salary_history WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: 'Đã xóa bản ghi lương' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
});

module.exports = router;
