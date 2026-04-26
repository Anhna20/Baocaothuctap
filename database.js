const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'database', 'hrms.db');

// Tạo thư mục database nếu chưa có
if (!fs.existsSync(path.join(__dirname, 'database'))) {
  fs.mkdirSync(path.join(__dirname, 'database'));
}

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Tạo bảng
db.exec(`
  CREATE TABLE IF NOT EXISTS departments (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    code        TEXT UNIQUE NOT NULL,
    name        TEXT NOT NULL,
    description TEXT,
    created_at  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS positions (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    department_id INTEGER NOT NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)
  );

  CREATE TABLE IF NOT EXISTS employees (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    code          TEXT UNIQUE NOT NULL,
    full_name     TEXT NOT NULL,
    gender        TEXT CHECK(gender IN ('Nam', 'Nữ', 'Khác')),
    birth_date    TEXT,
    id_card       TEXT,
    phone         TEXT,
    email         TEXT,
    address       TEXT,
    department_id INTEGER,
    position_id   INTEGER,
    start_date    TEXT,
    status        TEXT DEFAULT 'active' CHECK(status IN ('active', 'inactive')),
    avatar_url    TEXT,
    created_at    TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (department_id) REFERENCES departments(id),
    FOREIGN KEY (position_id)   REFERENCES positions(id)
  );

  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    email         TEXT,
    role          TEXT NOT NULL CHECK(role IN ('admin', 'user')),
    employee_id   INTEGER,
    created_at    TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    work_date   TEXT NOT NULL,
    check_in    TEXT,
    check_out   TEXT,
    work_hours  REAL,
    status      TEXT CHECK(status IN ('present', 'late', 'absent', 'holiday')),
    note        TEXT,
    UNIQUE(employee_id, work_date),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS leaves (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    leave_type  TEXT NOT NULL,
    start_date  TEXT NOT NULL,
    end_date    TEXT NOT NULL,
    reason      TEXT,
    status      TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    reviewed_by INTEGER,
    reviewed_at TEXT,
    created_at  TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS contracts (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    code          TEXT UNIQUE NOT NULL,
    employee_id   INTEGER NOT NULL,
    contract_type TEXT NOT NULL,
    start_date    TEXT NOT NULL,
    end_date      TEXT,
    salary_base   REAL NOT NULL,
    status        TEXT DEFAULT 'active' CHECK(status IN ('active', 'expired', 'terminated')),
    note          TEXT,
    created_at    TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS payroll (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    month       INTEGER NOT NULL,
    year        INTEGER NOT NULL,
    salary_base REAL NOT NULL,
    allowances  REAL DEFAULT 0,
    deductions  REAL DEFAULT 0,
    net_salary  REAL,
    work_days   INTEGER,
    note        TEXT,
    created_at  TEXT DEFAULT (datetime('now')),
    UNIQUE(employee_id, month, year),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS profile_change_requests (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id  INTEGER NOT NULL,
    requested_by INTEGER NOT NULL,
    field_name   TEXT NOT NULL,
    old_value    TEXT,
    new_value    TEXT NOT NULL,
    status       TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    reviewed_by  INTEGER,
    reviewed_at  TEXT,
    note         TEXT,
    created_at   TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id)  REFERENCES employees(id),
    FOREIGN KEY (requested_by) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS avatar_requests (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id  INTEGER NOT NULL,
    requested_by INTEGER NOT NULL,
    avatar_path  TEXT NOT NULL,
    status       TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    reviewed_by  INTEGER,
    reviewed_at  TEXT,
    created_at   TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id)  REFERENCES employees(id),
    FOREIGN KEY (requested_by) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS salary_history (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id    INTEGER NOT NULL,
    effective_date TEXT NOT NULL,
    salary_base    REAL NOT NULL,
    reason         TEXT,
    created_by     INTEGER,
    created_at     TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (created_by)  REFERENCES users(id)
  );

  -- Câu hỏi bảo mật để xác minh khi reset mật khẩu
  CREATE TABLE IF NOT EXISTS security_questions (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER NOT NULL UNIQUE,
    question      TEXT NOT NULL,
    answer_hash   TEXT NOT NULL,
    created_at    TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  -- Ca làm việc: áp dụng cho toàn công ty hoặc từng phòng ban
  CREATE TABLE IF NOT EXISTS work_shifts (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    check_in_time TEXT NOT NULL,   -- giờ bắt đầu ca, VD: "08:00"
    check_out_time TEXT NOT NULL,  -- giờ kết thúc ca, VD: "17:30"
    late_threshold INTEGER DEFAULT 15, -- trễ bao nhiêu phút thì tính đi muộn
    department_id INTEGER,         -- NULL = áp dụng toàn công ty
    is_default    INTEGER DEFAULT 0, -- 1 = ca mặc định
    created_at    TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (department_id) REFERENCES departments(id)
  );

  -- Bảng tin nội bộ
  CREATE TABLE IF NOT EXISTS announcements (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    title        TEXT NOT NULL,
    content      TEXT NOT NULL,
    priority     TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('normal','important','urgent')),
    category     TEXT NOT NULL DEFAULT 'general' CHECK(category IN ('general','policy','event','urgent')),
    target_dept  INTEGER,        -- NULL = toàn công ty, có giá trị = phòng ban cụ thể
    is_pinned    INTEGER DEFAULT 0,
    expires_at   TEXT,           -- NULL = không hết hạn
    created_by   INTEGER,
    created_at   TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (created_by)  REFERENCES users(id),
    FOREIGN KEY (target_dept) REFERENCES departments(id)
  );

  -- Trạng thái đã đọc bảng tin
  CREATE TABLE IF NOT EXISTS announcement_reads (
    announcement_id INTEGER NOT NULL,
    user_id         INTEGER NOT NULL,
    read_at         TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (announcement_id, user_id),
    FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id)         REFERENCES users(id)
  );
`);

// Migration: thêm các cột mới vào contracts nếu chưa có (tương thích DB cũ)
const contractCols = db.prepare("PRAGMA table_info(contracts)").all().map(r => r.name);
const contractMigrations = [
  { col: 'allowances',      sql: 'ALTER TABLE contracts ADD COLUMN allowances REAL DEFAULT 0' },
  { col: 'payment_method',  sql: "ALTER TABLE contracts ADD COLUMN payment_method TEXT DEFAULT 'Chuyển khoản'" },
  { col: 'payment_day',     sql: 'ALTER TABLE contracts ADD COLUMN payment_day INTEGER DEFAULT 5' },
  { col: 'signed_at',       sql: 'ALTER TABLE contracts ADD COLUMN signed_at TEXT' },
  { col: 'signed_by',       sql: 'ALTER TABLE contracts ADD COLUMN signed_by TEXT' },
  { col: 'attachment_url',  sql: 'ALTER TABLE contracts ADD COLUMN attachment_url TEXT' },
];
for (const m of contractMigrations) {
  if (!contractCols.includes(m.col)) db.exec(m.sql);
}

// Migration: thêm các cột mới vào announcements nếu chưa có
const annCols = db.prepare("PRAGMA table_info(announcements)").all().map(r => r.name);
const annMigrations = [
  { col: 'category',    sql: "ALTER TABLE announcements ADD COLUMN category TEXT NOT NULL DEFAULT 'general'" },
  { col: 'target_dept', sql: 'ALTER TABLE announcements ADD COLUMN target_dept INTEGER' },
  { col: 'is_pinned',   sql: 'ALTER TABLE announcements ADD COLUMN is_pinned INTEGER DEFAULT 0' },
  { col: 'expires_at',  sql: 'ALTER TABLE announcements ADD COLUMN expires_at TEXT' },
];
for (const m of annMigrations) {
  if (!annCols.includes(m.col)) db.exec(m.sql);
}

// Migration: thêm shift_id vào attendance và đổi unique constraint
const attCols = db.prepare("PRAGMA table_info(attendance)").all().map(r => r.name);
if (!attCols.includes('shift_id')) {
  db.exec('ALTER TABLE attendance ADD COLUMN shift_id INTEGER REFERENCES work_shifts(id)');
  // Tạo unique index mới (employee_id, work_date, shift_id) — cho phép nhiều ca/ngày
  // Xóa unique constraint cũ không thể ALTER trong SQLite, nhưng index mới sẽ enforce
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_att_emp_date_shift ON attendance(employee_id, work_date, COALESCE(shift_id, 0))');
}
const userCols = db.prepare("PRAGMA table_info(users)").all().map(r => r.name);
if (!userCols.includes('permissions')) {
  db.exec("ALTER TABLE users ADD COLUMN permissions TEXT DEFAULT '[]'");
}
if (!userCols.includes('token_version')) {
  db.exec("ALTER TABLE users ADD COLUMN token_version INTEGER DEFAULT 0");
}

// Khởi tạo lần đầu — sinh setup token thay vì hardcode mật khẩu
const crypto = require('crypto');
let SETUP_TOKEN = null;

function seedIfEmpty() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
  if (count > 0) return;
  // DB trống → sinh setup token, chờ admin tạo tài khoản qua API
  SETUP_TOKEN = crypto.randomBytes(24).toString('hex');
  console.log('\n' + '='.repeat(60));
  console.log('  HỆ THỐNG CHƯA CÓ TÀI KHOẢN ADMIN');
  console.log('  Dùng setup token sau để tạo tài khoản admin:');
  console.log(`\n  SETUP_TOKEN: ${SETUP_TOKEN}\n`);
  console.log('  POST /api/auth/setup');
  console.log('  Body: { "token": "...", "username": "...", "password": "..." }');
  console.log('='.repeat(60) + '\n');
}

seedIfEmpty();

function getSetupToken() { return SETUP_TOKEN; }
function clearSetupToken() { SETUP_TOKEN = null; }

// Chạy: node database.js --seed  →  xóa sạch và seed lại
if (require.main === module && process.argv.includes('--seed')) {
  const tables = ['salary_history','avatar_requests','profile_change_requests','payroll','contracts','leaves','attendance','users','employees','positions','departments','work_shifts'];
  db.transaction(() => {
    tables.forEach(t => db.prepare(`DELETE FROM ${t}`).run());
    db.prepare(`DELETE FROM sqlite_sequence WHERE name IN (${tables.map(() => '?').join(',')})`).run(...tables);
  })();
  seedIfEmpty();
  db.close();
  process.exit(0);
}

module.exports = db;
module.exports.getSetupToken = getSetupToken;
module.exports.clearSetupToken = clearSetupToken;
