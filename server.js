require('dotenv').config();
const express = require('express');
const path = require('path');

// Kết nối DB, tạo bảng và seed nếu chưa có dữ liệu
require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Tất cả API đều đi qua /api
app.use('/api', require('./routes'));

// Trả 404 nếu gọi API không tồn tại
app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint không tồn tại' });
});

// /admin → index.html (admin portal)
app.get('/admin', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mọi route khác đều trả index.html (SPA)
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Xử lý lỗi chung
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Lỗi server' });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy: http://localhost:${PORT}`);
  console.log(`Trang quản trị:   http://localhost:${PORT}/?admin=1`);
});

module.exports = app;
