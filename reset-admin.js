/**
 * reset-admin.js — Reset mật khẩu admin qua terminal
 * Chạy: node reset-admin.js
 * Yêu cầu: có quyền truy cập máy chủ (chạy trực tiếp trên server)
 */
const db = require('./database');
const bcrypt = require('bcryptjs');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(r => rl.question(q, r));

(async () => {
  console.log('\n=== RESET MẬT KHẨU ADMIN ===\n');

  // Liệt kê các tài khoản admin
  const admins = db.prepare("SELECT id, username FROM users WHERE role = 'admin'").all();
  if (!admins.length) { console.log('Không có tài khoản admin nào.'); rl.close(); return; }

  console.log('Danh sách tài khoản admin:');
  admins.forEach((a, i) => console.log(`  ${i + 1}. ${a.username}`));

  const username = await ask('\nNhập username cần reset: ');
  const user = db.prepare('SELECT id FROM users WHERE username = ? AND role = ?').get(username.trim(), 'admin');
  if (!user) { console.log('Không tìm thấy tài khoản admin này.'); rl.close(); return; }

  const newPass = await ask('Nhập mật khẩu mới (tối thiểu 8 ký tự): ');
  if (newPass.length < 8) { console.log('Mật khẩu quá ngắn.'); rl.close(); return; }

  const confirm = await ask('Xác nhận mật khẩu mới: ');
  if (newPass !== confirm) { console.log('Mật khẩu không khớp.'); rl.close(); return; }

  db.prepare('UPDATE users SET password_hash = ?, token_version = token_version + 1 WHERE id = ?')
    .run(bcrypt.hashSync(newPass, 10), user.id);

  console.log(`\n✓ Đã reset mật khẩu cho "${username.trim()}". Tất cả phiên đăng nhập cũ đã bị vô hiệu.\n`);
  rl.close();
})();
