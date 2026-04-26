const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const db = require('../database');

// ── Upload avatar ──────────────────────────────────────────────────────────────
const UPLOADS_DIR = path.join(__dirname, '..', 'public', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE_MB = 3;

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `avatar_${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE_MB * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Chỉ chấp nhận file ảnh JPG, PNG, WEBP, GIF'));
  },
});

// ── Middleware ─────────────────────────────────────────────────────────────────

// Kiểm tra JWT từ header Authorization: Bearer <token>
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Token xác thực không được cung cấp' });
  }
  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Kiểm tra token_version — nếu đổi role thì token cũ bị vô hiệu
    const user = db.prepare('SELECT token_version, role FROM users WHERE id = ?').get(decoded.userId);
    if (!user || (decoded.tv !== undefined && decoded.tv !== user.token_version)) {
      return res.status(401).json({ success: false, message: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại' });
    }
    req.user = { userId: decoded.userId, role: decoded.role };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token không hợp lệ hoặc đã hết hạn' });
  }
}

// Kiểm tra role — dùng sau authMiddleware
function requireRole(...roles) {
  return function (req, res, next) {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền thực hiện thao tác này' });
    }
    next();
  };
}

// Lấy permissions của user từ DB (cache trên req)
function getUserPermissions(userId) {
  const row = db.prepare('SELECT permissions, role FROM users WHERE id = ?').get(userId);
  if (!row) return [];
  if (row.role === 'admin') return ['*']; // admin có tất cả
  try { return JSON.parse(row.permissions || '[]'); } catch { return []; }
}

// Middleware kiểm tra permission — admin luôn pass
function requirePermission(perm) {
  return function (req, res, next) {
    if (req.user?.role === 'admin') return next();
    const perms = getUserPermissions(req.user?.userId);
    if (perms.includes('*') || perms.includes(perm)) return next();
    return res.status(403).json({ success: false, message: 'Bạn không có quyền thực hiện thao tác này' });
  };
}

module.exports = { authMiddleware, requireRole, requirePermission, getUserPermissions, upload, MAX_SIZE_MB };
