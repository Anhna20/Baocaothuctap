// ── SVG Icons ──────────────────────────────────────────────────
const ICONS = {
  dashboard:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  employees:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  departments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  attendance:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/></svg>`,
  leaves:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8C8 10 5.9 16.17 3.82 19.34A1 1 0 0 0 4.69 21h.31a1 1 0 0 0 .91-.59C7.71 16.5 12 14 17 14"/><path d="M17 8c0 0 2-4 5-5-1 3-1 5-1 5"/><path d="M17 8c0 0-2-4-5-5 1 3 1 5 1 5"/></svg>`,
  contracts:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  payroll:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  reports:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  profile:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/><line x1="12" y1="12" x2="12" y2="21"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
  edit:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  plus:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  filter:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  check:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  x:           `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  print:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  key:         `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
  save:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  list:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  building:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
  user:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  warning:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  money:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  clock:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  announce:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
};

// ── Enum Label Constants ────────────────────────────────────────
const CONTRACT_TYPE_LABELS = {
  probation:  'Thử việc',
  fixed_term: 'Có thời hạn',
  indefinite: 'Không thời hạn',
};

const LEAVE_TYPE_LABELS = {
  annual:   'Nghỉ phép năm',
  sick:     'Nghỉ ốm',
  personal: 'Việc riêng',
  other:    'Khác',
};

const ATT_STATUS_LABELS = {
  present: ['badge-success', 'Có mặt'],
  late:    ['badge-warning', 'Đi muộn'],
  absent:  ['badge-danger',  'Vắng'],
  holiday: ['badge-info',    'Nghỉ lễ'],
};

const CONTRACT_STATUS_LABELS = {
  active:     ['badge-success',   'Còn hiệu lực'],
  expired:    ['badge-danger',    'Hết hạn'],
  terminated: ['badge-secondary', 'Đã chấm dứt'],
};

const EMP_STATUS_LABELS = {
  active:   ['badge-success', 'Đang làm'],
  inactive: ['badge-danger',  'Nghỉ việc'],
};

// Helpers dùng chung
function attBadge(s) {
  const [cls, lbl] = ATT_STATUS_LABELS[s] || ['badge-secondary', s || ''];
  return `<span class="badge ${cls}">${lbl}</span>`;
}
function contractBadge(s) {
  const [cls, lbl] = CONTRACT_STATUS_LABELS[s] || ['badge-secondary', s || ''];
  return `<span class="badge ${cls}">${lbl}</span>`;
}
function leaveBadge(s) {
  const m = { pending: ['badge-warning','Chờ duyệt'], approved: ['badge-success','Đã duyệt'], rejected: ['badge-danger','Từ chối'] };
  const [cls, lbl] = m[s] || ['badge-secondary', s];
  return `<span class="badge ${cls}">${lbl}</span>`;
}

// Format tiền VND — làm tròn xuống 1.000, luôn có 3 số 0 cuối
function fmtMoney(n, fallback = '—') {
  if (n == null || n === '') return fallback;
  const v = Math.floor(Number(n) / 1000) * 1000;
  return v.toLocaleString('vi-VN') + ' đ';
}

// ── App ─────────────────────────────────────────────────────────
class HRApp {
  constructor() {
    this.token = localStorage.getItem('hrms_token');
    this.user  = JSON.parse(localStorage.getItem('hrms_user') || 'null');
    this.currentPage = 'dashboard';
    this._departments = [];
    this.init();
  }

  async init() {
    document.body.classList.add(this._isAdminPortal() ? 'portal-admin' : 'portal-employee');

    // Kiểm tra hệ thống đã setup chưa
    const status = await fetch('/api/auth/status').then(r => r.json()).catch(() => null);
    if (status?.needsSetup) { this.showSetup(); return; }

    const isAdminPortal = this._isAdminPortal();
    const roleOk = this.user && (
      (isAdminPortal  && this.user.role === 'admin') ||
      (!isAdminPortal && this.user.role === 'user')
    );
    if (this.token && roleOk) {
      this.showApp();
    } else {
      if (this.token && !roleOk) {
        localStorage.removeItem('hrms_token');
        localStorage.removeItem('hrms_user');
        this.token = null; this.user = null;
      }
      this.showLogin();
    }
    this.setupLoginForm();
    this.setupForgotPassword();
  }

  showSetup() {
    document.body.innerHTML = `
      <div class="auth-screen">
        <div class="auth-card" style="max-width:460px">
          <div class="auth-brand">
            <div class="auth-logo admin" style="background:var(--blue)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h1>Khởi tạo hệ thống</h1>
            <p>Tạo tài khoản quản trị viên đầu tiên</p>
          </div>
          <div id="setupError" class="auth-error"></div>
          <form class="auth-form" id="setupForm">
            <div class="field">
              <label>Setup Token *</label>
              <input type="text" id="setupToken" placeholder="Lấy từ console server" autocomplete="off">
            </div>
            <div class="field">
              <label>Tên đăng nhập *</label>
              <input type="text" id="setupUsername" placeholder="VD: admin" autocomplete="off">
            </div>
            <div class="field">
              <label>Mật khẩu * (tối thiểu 8 ký tự)</label>
              <input type="password" id="setupPassword" placeholder="Mật khẩu mạnh">
            </div>
            <button type="submit" class="auth-btn admin">Tạo tài khoản Admin</button>
          </form>
          <div class="auth-hint" style="margin-top:16px">
            Setup token được in ra <strong>console server</strong> khi khởi động lần đầu.
          </div>
        </div>
      </div>`;
    document.getElementById('setupForm').addEventListener('submit', async e => {
      e.preventDefault();
      const errEl = document.getElementById('setupError');
      errEl.style.display = 'none';
      const token = document.getElementById('setupToken').value.trim();
      const username = document.getElementById('setupUsername').value.trim();
      const password = document.getElementById('setupPassword').value;
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, username, password }),
      }).then(r => r.json()).catch(() => null);
      if (res?.success) {
        document.body.innerHTML = '';
        window.app = new HRApp();
      } else {
        errEl.style.display = 'block';
        errEl.textContent = res?.message || 'Lỗi khởi tạo';
      }
    });
  }

  async api(method, url, body = null) {
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (this.token) opts.headers['Authorization'] = `Bearer ${this.token}`;
    if (body) opts.body = JSON.stringify(body);
    try {
      const res = await fetch(url, opts);
      // Chỉ logout khi đang đăng nhập rồi mà token hết hạn,
      // không logout khi đang ở màn hình login (chưa có token)
      if (res.status === 401 && this.token) { this.logout(); return null; }
      return res.json();
    } catch {
      this.showNotification('Lỗi kết nối server', 'error');
      return null;
    }
  }

  _isAdminPortal() {
    const p = window.location.pathname;
    return p.endsWith('/admin') || p.endsWith('/admin/') || new URLSearchParams(window.location.search).get('admin') === '1';
  }

  // Kiểm tra permission — admin luôn true
  hasPerm(perm) {
    if (!this.user) return false;
    if (this.user.role === 'admin') return true;
    const perms = this.user.permissions || [];
    return perms.includes(perm);
  }

  showLogin() {
    document.getElementById('appContainer').style.display = 'none';
    document.getElementById('forgotScreen').style.display = 'none';
    if (this._isAdminPortal()) {
      document.getElementById('loginScreen').style.display = 'none';
      document.getElementById('adminLoginScreen').style.display = 'flex';
    } else {
      document.getElementById('adminLoginScreen').style.display = 'none';
      document.getElementById('loginScreen').style.display = 'flex';
    }
  }

  showApp() {
    ['loginScreen','adminLoginScreen','forgotScreen'].forEach(id => {
      document.getElementById(id).style.display = 'none';
    });
    document.getElementById('appContainer').style.display = 'flex';
    const isAdmin = this.user && this.user.role === 'admin';
    const header  = document.getElementById('sidebarHeader');
    const logoEl  = document.getElementById('sidebarLogoIcon');
    if (isAdmin) {
      header.className = 'sidebar-brand admin';
      logoEl.innerHTML = ICONS.dashboard;
      document.getElementById('sidebarTitle').textContent    = 'QUẢN LÝ NHÂN SỰ';
      document.getElementById('sidebarSubtitle').textContent = 'HR Management System';
    } else {
      header.className = 'sidebar-brand employee';
      logoEl.innerHTML = ICONS.user;
      document.getElementById('sidebarTitle').textContent    = 'CỔNG NHÂN VIÊN';
      document.getElementById('sidebarSubtitle').textContent = 'Employee Self-Service';
    }
    this.renderSidebar();
    const uname = this.user?.username || 'Admin';
    const sidebarUser = document.getElementById('sidebarUser');
    if (sidebarUser) {
      sidebarUser.innerHTML = `
        <div class="sidebar-user-avatar">${uname.charAt(0).toUpperCase()}</div>
        <div class="sidebar-user-info">
          <span class="sidebar-user-name">${uname}</span>
          <span class="sidebar-user-role">${isAdmin ? 'Quản trị viên' : 'Nhân viên'}</span>
        </div>`;
    }
    this.loadPage('dashboard');
    this._setupGlobalSearch();
    this._loadNotifBadge();
  }

  setupLoginForm() {
    document.getElementById('loginForm').addEventListener('submit', async e => {
      e.preventDefault();
      await this._doLogin(
        document.getElementById('username').value,
        document.getElementById('password').value,
        document.getElementById('errorMessage')
      );
    });
    document.getElementById('adminLoginForm').addEventListener('submit', async e => {
      e.preventDefault();
      await this._doLogin(
        document.getElementById('adminUsername').value,
        document.getElementById('adminPassword').value,
        document.getElementById('adminErrorMessage')
      );
    });
    // Ẩn thông báo lỗi khi người dùng bắt đầu gõ lại
    ['username','password'].forEach(id => {
      document.getElementById(id)?.addEventListener('keydown', () => {
        document.getElementById('errorMessage').style.display = 'none';
      });
    });
    ['adminUsername','adminPassword'].forEach(id => {
      document.getElementById(id)?.addEventListener('keydown', () => {
        document.getElementById('adminErrorMessage').style.display = 'none';
      });
    });
  }

  async _doLogin(username, password, errEl) {
    errEl.style.display = 'none';
    const btn = errEl.closest('form')?.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Đang đăng nhập...'; }
    const data = await this.api('POST', '/api/auth/login', { username, password });
    if (btn) { btn.disabled = false; btn.textContent = 'Đăng nhập'; }
    if (data && data.success) {
      const isAdminPortal = this._isAdminPortal();
      if (isAdminPortal && data.role !== 'admin') {
        errEl.style.display = 'block';
        errEl.textContent = 'Tài khoản này không có quyền truy cập trang quản trị.';
        return;
      }
      if (!isAdminPortal && data.role !== 'user') {
        errEl.style.display = 'block';
        errEl.textContent = 'Quản trị viên vui lòng đăng nhập tại trang quản trị.';
        return;
      }
      this.token = data.token;
      this.user  = { userId: data.userId, role: data.role, username: data.username, permissions: data.permissions || [] };
      localStorage.setItem('hrms_token', this.token);
      localStorage.setItem('hrms_user', JSON.stringify(this.user));
      this.showApp();
      // Nếu là user và chưa thiết lập câu hỏi bảo mật → yêu cầu ngay
      if (data.role === 'user' && !data.hasSecurityQuestion) {
        document.getElementById('setupSQModal').style.display = 'flex';
      }
    } else {
      errEl.style.display = 'block';
      errEl.textContent = (data && data.message) || 'Đăng nhập thất bại';
    }
  }

  setupForgotPassword() {
    document.getElementById('forgotPasswordLink')?.addEventListener('click', e => {
      e.preventDefault(); this._showForgot();
    });

    // Bước 1: nhập username → lấy câu hỏi bảo mật
    document.getElementById('forgotStep1Form')?.addEventListener('submit', async e => {
      e.preventDefault();
      const username = document.getElementById('forgotUsername').value.trim();
      const errEl = document.getElementById('forgotError');
      errEl.style.display = 'none';
      const data = await this.api('GET', `/api/auth/security-question?username=${encodeURIComponent(username)}`);
      if (data && data.success) {
        document.getElementById('forgotQuestionText').textContent = data.question;
        document.getElementById('forgotStep1').style.display = 'none';
        document.getElementById('forgotStep2').style.display = 'block';
      } else {
        errEl.style.display = 'block';
        errEl.textContent = (data && data.message) || 'Không tìm thấy tài khoản';
      }
    });

    // Bước 2: trả lời câu hỏi + nhập mật khẩu mới
    document.getElementById('forgotStep2Form')?.addEventListener('submit', async e => {
      e.preventDefault();
      const errEl = document.getElementById('forgotError');
      errEl.style.display = 'none';
      const data = await this.api('POST', '/api/auth/reset-password', {
        username: document.getElementById('forgotUsername').value.trim(),
        securityAnswer: document.getElementById('forgotAnswer').value,
        newPassword: document.getElementById('forgotNewPassword').value,
      });
      if (data && data.success) {
        this.showNotification('Đặt lại mật khẩu thành công!', 'success');
        document.getElementById('forgotScreen').style.display = 'none';
        this.showLogin();
      } else {
        errEl.style.display = 'block';
        errEl.textContent = (data && data.message) || 'Lỗi đặt lại mật khẩu';
      }
    });
  }

  _showForgot() {
    // Reset về bước 1 mỗi lần mở
    document.getElementById('forgotStep1').style.display = 'block';
    document.getElementById('forgotStep2').style.display = 'none';
    document.getElementById('forgotError').style.display = 'none';
    document.getElementById('forgotUsername').value = '';
    document.getElementById('forgotAnswer') && (document.getElementById('forgotAnswer').value = '');
    document.getElementById('forgotNewPassword').value = '';
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminLoginScreen').style.display = 'none';
    document.getElementById('forgotScreen').style.display = 'flex';
  }

  backFromForgot() {
    document.getElementById('forgotScreen').style.display = 'none';
    this.showLogin();
  }

  logout() {
    const wasAdmin = this.user && this.user.role === 'admin';
    localStorage.removeItem('hrms_token');
    localStorage.removeItem('hrms_user');
    this.token = null; this.user = null;
    window.location.href = wasAdmin ? '/admin' : '/';
  }

  renderSidebar() {
    const role = this.user ? this.user.role : 'user';
    const isEmployee = role === 'user';
    const activeClass = isEmployee ? 'active-green' : 'active';

    const adminGroups = [
      {
        label: 'Tổng quan',
        items: [
          { page: 'dashboard',   icon: 'dashboard',   label: 'Dashboard' },
        ]
      },
      {
        label: 'Nhân sự',
        items: [
          { page: 'employees',   icon: 'employees',   label: 'Nhân viên' },
          { page: 'departments', icon: 'departments', label: 'Phòng ban' },
          { page: 'contracts',   icon: 'contracts',   label: 'Hợp đồng' },
        ]
      },
      {
        label: 'Vận hành',
        items: [
          { page: 'attendance',  icon: 'attendance',  label: 'Chấm công' },
          { page: 'leaves',      icon: 'leaves',      label: 'Nghỉ phép' },
          { page: 'payroll',     icon: 'payroll',     label: 'Bảng lương' },
        ]
      },
      {
        label: 'Hệ thống',
        items: [
          { page: 'announcements', icon: 'announce', label: 'Bảng tin' },
          { page: 'reports',     icon: 'reports',     label: 'Báo cáo' },
          { page: 'users',       icon: 'users',       label: 'Tài khoản' },
          { page: 'profile',     icon: 'profile',     label: 'Hồ sơ cá nhân' },
        ]
      },
    ];

    const userGroups = [
      {
        label: 'Tổng quan',
        items: [{ page: 'dashboard', icon: 'dashboard', label: 'Dashboard' }]
      },
      {
        label: 'Cá nhân',
        items: [
          { page: 'announcements', icon: 'announce',   label: 'Bảng tin' },
          { page: 'attendance',    icon: 'attendance', label: 'Chấm công' },
          { page: 'leaves',        icon: 'leaves',     label: 'Nghỉ phép' },
          { page: 'payroll',       icon: 'payroll',    label: 'Bảng lương' },
          { page: 'profile',       icon: 'profile',    label: 'Hồ sơ cá nhân' },
        ]
      },
      ...(this.hasPerm('employees.view') || this.hasPerm('employees.manage') ? [{
        label: 'Quản lý',
        items: [
          ...(this.hasPerm('employees.view') || this.hasPerm('employees.manage') ? [{ page: 'employees', icon: 'employees', label: 'Nhân viên' }] : []),
          ...(this.hasPerm('departments.view') || this.hasPerm('departments.manage') ? [{ page: 'departments', icon: 'departments', label: 'Phòng ban' }] : []),
          ...(this.hasPerm('attendance.view') || this.hasPerm('attendance.manage') ? [{ page: 'attendance', icon: 'attendance', label: 'Chấm công PB' }] : []),
          ...(this.hasPerm('leaves.view') || this.hasPerm('leaves.approve') ? [{ page: 'leaves', icon: 'leaves', label: 'Nghỉ phép PB' }] : []),
          ...(this.hasPerm('payroll.view') || this.hasPerm('payroll.manage') ? [{ page: 'payroll', icon: 'payroll', label: 'Bảng lương PB' }] : []),
          ...(this.hasPerm('reports.view') ? [{ page: 'reports', icon: 'reports', label: 'Báo cáo' }] : []),
          ...(this.hasPerm('announcements.manage') ? [{ page: 'announcements', icon: 'announce', label: 'Bảng tin' }] : []),
        ].filter(i => i)
      }] : []),
    ];

    const groups = role === 'admin' ? adminGroups : userGroups;
    const html = groups.map(g => `
      <div class="nav-group-label">${g.label}</div>
      ${g.items.map(i => `
        <a href="#${i.page}" class="nav-item ${this.currentPage === i.page ? activeClass : ''}" data-page="${i.page}">
          ${ICONS[i.icon] || ''}
          ${i.label}
        </a>`).join('')}
    `).join('');

    document.getElementById('navMenu').innerHTML = html;
    document.querySelectorAll('.nav-item').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        this.loadPage(el.dataset.page);
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active','active-green'));
        el.classList.add(activeClass);
      });
    });
  }

  loadPage(page) {
    this.currentPage = page;
    const titles = {
      dashboard: 'Dashboard', employees: 'Quản lý Nhân viên',
      departments: 'Phòng ban & Chức vụ', attendance: 'Chấm công',
      leaves: 'Nghỉ phép', contracts: 'Hợp đồng lao động',
      payroll: 'Bảng lương', reports: 'Thống kê & Báo cáo',
      profile: 'Hồ sơ cá nhân', users: 'Quản lý tài khoản',
      announcements: 'Bảng tin nội bộ',
    };
    document.getElementById('page-title').textContent = titles[page] || page;
    document.getElementById('page-subtitle').textContent = 'Hệ thống Quản lý Nhân sự';
    document.getElementById('main-content').innerHTML = `<div class="spinner"></div>`;
    const method = `render${page.charAt(0).toUpperCase() + page.slice(1)}`;
    if (typeof this[method] === 'function') this[method]();
    else document.getElementById('main-content').innerHTML = `<div class="card"><p style="color:var(--text-sub)">Trang đang phát triển.</p></div>`;
  }

  showNotification(msg, type = 'info') {
    const el = document.getElementById('notification');
    el.textContent = msg;
    el.className = `toast ${type}`;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 3000);
  }

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  }

  // Chuyển native <datalist> thành custom dropdown có style đồng nhất
  _setupAutocomplete(inputId, datalistId) {
    const input = document.getElementById(inputId);
    const datalist = document.getElementById(datalistId);
    if (!input || !datalist) return;
    if (input.dataset.autocompleteReady) return;
    input.dataset.autocompleteReady = '1';
    input.removeAttribute('list');

    const list = document.createElement('div');
    list.className = 'autocomplete-list';
    list.style.position = 'fixed';
    list.style.zIndex = '9999';
    document.body.appendChild(list);

    const reposition = () => {
      const rect = input.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      list.style.width = rect.width + 'px';
      list.style.left = rect.left + 'px';
      if (spaceBelow < 180 && rect.top > spaceBelow) {
        list.style.top = 'auto';
        list.style.bottom = (window.innerHeight - rect.top + 4) + 'px';
      } else {
        list.style.bottom = 'auto';
        list.style.top = (rect.bottom + 4) + 'px';
      }
    };

    const options = [...datalist.querySelectorAll('option')].map(o => o.value).filter(Boolean);
    let activeIdx = -1;

    const show = (items) => {
      if (!items.length) { list.classList.remove('open'); return; }
      activeIdx = -1;
      list.innerHTML = items.map(v =>
        `<div class="autocomplete-item" data-value="${v}">${v}</div>`
      ).join('');
      reposition();
      list.classList.add('open');
      list.querySelectorAll('.autocomplete-item').forEach(item => {
        item.addEventListener('mousedown', e => {
          e.preventDefault();
          input.value = item.dataset.value;
          list.classList.remove('open');
          input.dispatchEvent(new Event('input', { bubbles: true }));
        });
      });
    };

    input.addEventListener('input', () => {
      const q = input.value.toLowerCase();
      show(q ? options.filter(o => o.toLowerCase().includes(q)) : options);
    });
    input.addEventListener('focus', () => {
      show(options.filter(o => o.toLowerCase().includes(input.value.toLowerCase())));
    });
    input.addEventListener('blur', () => {
      setTimeout(() => list.classList.remove('open'), 150);
    });
    input.addEventListener('keydown', e => {
      const items = list.querySelectorAll('.autocomplete-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = Math.min(activeIdx + 1, items.length - 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = Math.max(activeIdx - 1, 0);
      } else if (e.key === 'Enter' && activeIdx >= 0) {
        e.preventDefault();
        input.value = items[activeIdx].dataset.value;
        list.classList.remove('open');
      } else if (e.key === 'Escape') {
        list.classList.remove('open');
      } else { return; }
      items.forEach((it, i) => it.classList.toggle('active', i === activeIdx));
    });
  }

  // ── GLOBAL SEARCH ──────────────────────────────────────────────
  _setupGlobalSearch() {
    const input = document.getElementById('globalSearch');
    if (!input) return;
    const wrap = input.closest('.topbar-search');
    let timer = null;
    let dropdown = null;

    const removeDropdown = () => {
      if (dropdown) { dropdown.remove(); dropdown = null; }
    };

    input.addEventListener('input', () => {
      clearTimeout(timer);
      const q = input.value.trim();
      if (!q) { removeDropdown(); return; }
      timer = setTimeout(async () => {
        const res = await this.api('GET', `/api/search?q=${encodeURIComponent(q)}`);
        removeDropdown();
        dropdown = document.createElement('div');
        dropdown.className = 'search-dropdown';
        const items = res?.data || [];
        if (!items.length) {
          dropdown.innerHTML = `<div class="search-dropdown-empty">Không tìm thấy kết quả cho "<strong>${q}</strong>"</div>`;
        } else {
          dropdown.innerHTML = items.map(e => `
            <div class="search-dropdown-item" data-id="${e.id}">
              <div class="search-dropdown-avatar">${(e.full_name||'?').charAt(0).toUpperCase()}</div>
              <div class="search-dropdown-info">
                <div class="search-dropdown-name">${e.full_name}</div>
                <div class="search-dropdown-meta">${e.department_name||''} ${e.position_name ? '· '+e.position_name : ''}</div>
              </div>
              <span class="search-dropdown-code">${e.code||''}</span>
            </div>`).join('');
          dropdown.querySelectorAll('.search-dropdown-item').forEach(el => {
            el.addEventListener('click', () => {
              removeDropdown();
              input.value = '';
              // Chuyển sang trang nhân viên và mở modal sửa
              this.loadPage('employees');
              document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active','active-green'));
              document.querySelector('[data-page="employees"]')?.classList.add('active');
              setTimeout(() => this.openEmployeeModal(parseInt(el.dataset.id)), 400);
            });
          });
        }
        wrap.appendChild(dropdown);
      }, 280);
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { removeDropdown(); input.value = ''; }
    });

    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) removeDropdown();
    });
  }

  // ── NOTIFICATION BADGE ─────────────────────────────────────────
  async _loadNotifBadge() {
    if (this.user?.role !== 'admin') return;
    const [dashRes, profileRes, avatarRes] = await Promise.all([
      this.api('GET', '/api/reports/dashboard'),
      this.api('GET', '/api/profile-requests'),
      this.api('GET', '/api/avatar/requests'),
    ]);
    const leavePending = dashRes?.data?.pending_leaves || 0;
    const profilePending = (profileRes?.data || []).filter(r => r.status === 'pending').length;
    const avatarPending = (avatarRes?.data || []).filter(r => r.status === 'pending').length;
    const total = leavePending + profilePending + avatarPending;

    const btn = document.querySelector('.topbar-icon-btn');
    if (!btn) return;
    btn.querySelector('.notif-badge')?.remove();
    if (total > 0) {
      const badge = document.createElement('span');
      badge.className = 'notif-badge';
      badge.textContent = total > 9 ? '9+' : total;
      btn.appendChild(badge);
      const parts = [];
      if (leavePending) parts.push(`${leavePending} đơn nghỉ phép`);
      if (profilePending) parts.push(`${profilePending} yêu cầu đổi thông tin`);
      if (avatarPending) parts.push(`${avatarPending} yêu cầu đổi avatar`);
      btn.title = parts.join(' · ') + ' chờ duyệt';
      btn.onclick = () => {
        // Ưu tiên chuyển đến trang có nhiều pending nhất
        const page = profilePending + avatarPending > 0 ? 'profile' : 'leaves';
        this.loadPage(page);
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active','active-green'));
        document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
      };
    }
  }

  // ── DASHBOARD ──────────────────────────────────────────────────
  async renderDashboard() {
    if (this.user && this.user.role === 'admin') await this._renderAdminDashboard();
    else await this._renderUserDashboard();
  }

  async _renderAdminDashboard() {
    const c = document.getElementById('main-content');
    const data = await this.api('GET', '/api/reports/dashboard');
    if (!data || !data.success) { c.innerHTML = '<div class="card"><p style="color:var(--text-sub)">Không thể tải dữ liệu.</p></div>'; return; }
    const d = data.data || {};
    const depts = d.employees_by_department || [];
    const total = d.total_employees || 0;
    const now = new Date();
    const greet = now.getHours() < 12 ? 'Chào buổi sáng' : now.getHours() < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const uname = this.user?.username || 'Admin';

    const bars = depts.map(dep => {
      const pct = total ? Math.round(dep.employee_count / total * 100) : 0;
      return `<div class="dept-bar-row">
        <div class="dept-bar-label">${dep.department_name}</div>
        <div class="dept-bar-track"><div class="dept-bar-fill" style="width:${pct}%"></div></div>
        <div class="dept-bar-count">${dep.employee_count} (${pct}%)</div>
      </div>`;
    }).join('');

    const shortcuts = [
      { page:'employees',   icon:'employees',   label:'Nhân viên',    color:'#e8eaf6', iconColor:'var(--blue)' },
      { page:'departments', icon:'departments', label:'Phòng ban',    color:'#E6F7F2', iconColor:'var(--green)' },
      { page:'attendance',  icon:'attendance',  label:'Chấm công',    color:'#FFF3E8', iconColor:'var(--orange)' },
      { page:'leaves',      icon:'leaves',      label:'Nghỉ phép',    color:'#fdf6dc', iconColor:'#8a6200' },
      { page:'contracts',   icon:'contracts',   label:'Hợp đồng',     color:'#FFF0F0', iconColor:'var(--red)' },
      { page:'payroll',     icon:'payroll',     label:'Bảng lương',   color:'#e8eaf6', iconColor:'var(--blue)' },
      { page:'reports',     icon:'reports',     label:'Báo cáo',      color:'#E6F7F2', iconColor:'var(--green)' },
      { page:'users',       icon:'users',       label:'Tài khoản',    color:'#F0F1F3', iconColor:'var(--gray-700)' },
    ];

    c.innerHTML = `
      <div class="welcome-banner">
        <div class="welcome-text">
          <h2>${greet}, ${uname}!</h2>
          <p>Hệ thống Quản lý Nhân sự — Tổng quan hôm nay</p>
          <span class="welcome-badge">${now.toLocaleDateString('vi-VN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</span>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card blue">
          <div class="stat-icon-wrap blue">${ICONS.employees}</div>
          <div class="stat-info"><div class="stat-value">${total}</div><div class="stat-label">Tổng nhân viên</div></div>
        </div>
        <div class="stat-card orange">
          <div class="stat-icon-wrap orange">${ICONS.leaves}</div>
          <div class="stat-info"><div class="stat-value">${d.pending_leaves || 0}</div><div class="stat-label">Đơn nghỉ chờ duyệt</div></div>
        </div>
        <div class="stat-card red">
          <div class="stat-icon-wrap red">${ICONS.contracts}</div>
          <div class="stat-info"><div class="stat-value">${d.expiring_contracts_count || 0}</div><div class="stat-label">Hợp đồng sắp hết hạn</div></div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon-wrap green">${ICONS.departments}</div>
          <div class="stat-info"><div class="stat-value">${depts.length}</div><div class="stat-label">Phòng ban</div></div>
        </div>
      </div>

      <div class="card">
        <div class="section-header">
          <span class="section-title">Phím tắt</span>
        </div>
        <div class="shortcut-grid">
          ${shortcuts.map(s => `
            <a href="#${s.page}" class="shortcut-item" onclick="event.preventDefault();app.loadPage('${s.page}');document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active','active-green'));document.querySelector('[data-page=${s.page}]')?.classList.add('active')">
              <div class="shortcut-icon" style="background:${s.color};color:${s.iconColor}">${ICONS[s.icon]}</div>
              <span class="shortcut-label">${s.label}</span>
            </a>`).join('')}
        </div>
      </div>

      <div class="dash-grid">
        <div>
          ${bars ? `<div class="card">
            <div class="section-header"><span class="section-title">Phân bổ nhân viên theo phòng ban</span></div>
            <div class="dept-chart">${bars}</div>
          </div>` : ''}
        </div>
        <div>
          <div class="card">
            <div class="section-header"><span class="section-title">Hoạt động gần đây</span></div>
            <div class="activity-list">
              ${d.pending_leaves > 0 ? `<div class="activity-item">
                <div class="activity-dot orange"></div>
                <div class="activity-content">
                  <div class="activity-title">${d.pending_leaves} đơn nghỉ phép chờ duyệt</div>
                  <div class="activity-time">Cần xử lý</div>
                </div>
              </div>` : ''}
              ${d.expiring_contracts_count > 0 ? `<div class="activity-item">
                <div class="activity-dot red"></div>
                <div class="activity-content">
                  <div class="activity-title">${d.expiring_contracts_count} hợp đồng sắp hết hạn</div>
                  <div class="activity-time">Trong 30 ngày tới</div>
                </div>
              </div>` : ''}
              <div class="activity-item">
                <div class="activity-dot blue"></div>
                <div class="activity-content">
                  <div class="activity-title">Tổng ${total} nhân viên đang làm việc</div>
                  <div class="activity-time">${depts.length} phòng ban</div>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-dot green"></div>
                <div class="activity-content">
                  <div class="activity-title">Hệ thống hoạt động bình thường</div>
                  <div class="activity-time">Cập nhật lúc ${now.toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit'})}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  async _renderUserDashboard() {
    const c = document.getElementById('main-content');
    const now = new Date(); const month = now.getMonth() + 1; const year = now.getFullYear();
    const greet = now.getHours() < 12 ? 'Chào buổi sáng' : now.getHours() < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const [empRes, leaveRes, payRes] = await Promise.all([
      this.api('GET', '/api/employees/me'),
      this.api('GET', '/api/leaves/my'),
      this.api('GET', `/api/payroll/my?month=${month}&year=${year}`),
    ]);
    const emp = empRes?.data || null;
    const leaves = leaveRes?.data || [];
    const latestPay = (payRes?.data || [])[0] || null;
    const fmt = n => n != null ? fmtMoney(n) : '—';
    const shortcuts = [
      { page:'leaves',  icon:'leaves',  label:'Tạo đơn nghỉ',  color:'#fdf6dc', iconColor:'#8a6200' },
      { page:'payroll', icon:'payroll', label:'Xem lương',      color:'#e8eaf6', iconColor:'var(--blue)' },
      { page:'profile', icon:'profile', label:'Hồ sơ cá nhân', color:'#E6F7F2', iconColor:'var(--green)' },
    ];
    c.innerHTML = `
      <div class="welcome-banner">
        <div class="welcome-text">
          <h2>${greet}, ${emp ? emp.full_name : this.user?.username}!</h2>
          <p>${emp ? (emp.position_name || emp.department_name || 'Nhân viên') : 'Cổng nhân viên tự phục vụ'}</p>
          <span class="welcome-badge">${now.toLocaleDateString('vi-VN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</span>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card blue">
          <div class="stat-icon-wrap blue">${ICONS.user}</div>
          <div class="stat-info">
            <div class="stat-value" style="font-size:17px">${emp ? emp.full_name : '—'}</div>
            <div class="stat-label">${emp ? (emp.department_name || 'Nhân viên') : 'Chưa liên kết hồ sơ'}</div>
          </div>
        </div>
        <div class="stat-card orange">
          <div class="stat-icon-wrap orange">${ICONS.clock}</div>
          <div class="stat-info"><div class="stat-value">${leaves.filter(l=>l.status==='pending').length}</div><div class="stat-label">Đơn nghỉ chờ duyệt</div></div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon-wrap green">${ICONS.check}</div>
          <div class="stat-info"><div class="stat-value">${leaves.filter(l=>l.status==='approved').length}</div><div class="stat-label">Đơn nghỉ đã duyệt</div></div>
        </div>
        <div class="stat-card blue">
          <div class="stat-icon-wrap blue">${ICONS.payroll}</div>
          <div class="stat-info"><div class="stat-value" style="font-size:15px">${latestPay ? fmt(latestPay.net_salary) : '—'}</div><div class="stat-label">Lương tháng ${month}/${year}</div></div>
        </div>
      </div>

      <div class="card">
        <div class="section-header"><span class="section-title">Phím tắt</span></div>
        <div class="shortcut-grid">
          ${shortcuts.map(s => `
            <a href="#${s.page}" class="shortcut-item" onclick="event.preventDefault();app.loadPage('${s.page}');document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active','active-green'));document.querySelector('[data-page=${s.page}]')?.classList.add('active-green')">
              <div class="shortcut-icon" style="background:${s.color};color:${s.iconColor}">${ICONS[s.icon]}</div>
              <span class="shortcut-label">${s.label}</span>
            </a>`).join('')}
        </div>
      </div>

      ${emp ? `<div class="card">
        <div class="section-header"><span class="section-title">Thông tin nhanh</span></div>
        <div class="info-grid">
          <div class="info-item"><div class="info-label">Mã nhân viên</div><div class="info-value">${emp.code||'—'}</div></div>
          <div class="info-item"><div class="info-label">Phòng ban</div><div class="info-value">${emp.department_name||'—'}</div></div>
          <div class="info-item"><div class="info-label">Chức vụ</div><div class="info-value">${emp.position_name||'—'}</div></div>
          <div class="info-item"><div class="info-label">Ngày vào làm</div><div class="info-value">${emp.start_date||'—'}</div></div>
        </div>
      </div>` : ''}`;
  }

  // ── EMPLOYEES ──────────────────────────────────────────────────
  async renderEmployees() {
    const c = document.getElementById('main-content');
    const [empRes, deptRes] = await Promise.all([
      this.api('GET', '/api/employees'),
      this.api('GET', '/api/departments'),
    ]);
    if (!empRes) return;
    this._departments = deptRes?.data || [];
    this._renderEmployeeTable(empRes.data || [], c);
  }

  _renderEmployeeTable(employees, container) {
    const isAdmin = this.user?.role === 'admin';
    const deptOptions = this._departments.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
    container.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div class="filter-bar">
            <input type="text" id="empSearch" placeholder="Tìm theo tên, mã NV..." class="search-input" style="width:220px">
            <button class="btn btn-secondary" onclick="app.searchEmployees()">${ICONS.search} Tìm</button>
          </div>
          ${isAdmin ? `<button class="btn btn-primary" onclick="app.openEmployeeModal()">${ICONS.plus} Thêm nhân viên</button>` : ''}
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>
              <th>Mã NV</th><th>Họ tên</th><th>Phòng ban</th><th>Chức vụ</th>
              <th>Email</th><th>SĐT</th><th>Trạng thái</th>
              ${isAdmin ? '<th>Thao tác</th>' : ''}
            </tr></thead>
            <tbody id="empTableBody">${this._buildEmployeeRows(employees, isAdmin)}</tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="empModal" style="display:none">
        <div class="modal" style="max-width:780px">
          <div class="modal-header">
            <h3 id="empModalTitle">Thêm nhân viên</h3>
            <button class="modal-close" onclick="app.closeModal('empModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body" style="overflow-y:auto">
            <input type="hidden" id="empId">
            <div class="form-row">
              <div class="form-group"><label>Mã nhân viên *</label><input type="text" id="empCode" placeholder="VD: NV006" list="empCodeSuggestions"><datalist id="empCodeSuggestions"><option value="NV0"></datalist></div>
              <div class="form-group"><label>Họ tên *</label><input type="text" id="empName" placeholder="Nguyễn Văn A"></div>
              <div class="form-group"><label>Phòng ban</label>
                <select id="empDept" onchange="app.loadPositions(this.value)">
                  <option value="">-- Chọn phòng ban --</option>${deptOptions}
                </select>
              </div>
              <div class="form-group"><label>Chức vụ</label>
                <select id="empPos"><option value="">-- Chọn chức vụ --</option></select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Email</label><input type="email" id="empEmail" placeholder="email@company.com"></div>
              <div class="form-group"><label>Số điện thoại</label><input type="text" id="empPhone" placeholder="0901234567"></div>
              <div class="form-group"><label>Ngày sinh</label><input type="date" id="empDob"></div>
              <div class="form-group"><label>Ngày vào làm</label><input type="date" id="empHireDate"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Giới tính</label>
                <select id="empGender">
                  <option value="">-- Chọn --</option>
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>
              <div class="form-group"><label>Trạng thái</label>
                <select id="empStatus"><option value="active">Đang làm</option><option value="inactive">Nghỉ việc</option></select>
              </div>
              <div class="form-group" style="flex:2"><label>Địa chỉ</label><input type="text" id="empAddress" placeholder="Địa chỉ"></div>
            </div>
            <div id="empAccountSection">
              <div class="section-divider">
                <div class="section-divider-label">${ICONS.key} Tài khoản đăng nhập</div>
                <div class="form-row">
                  <div class="form-group"><label>Tên đăng nhập *</label><input type="text" id="empUsername" placeholder="VD: nv006"></div>
                  <div class="form-group"><label>Mật khẩu *</label><div style="position:relative"><input type="password" id="empPassword" placeholder="Mật khẩu" style="padding-right:36px"><button type="button" onclick="const i=document.getElementById('empPassword'),show=i.type==='password';i.type=show?'text':'password';this.innerHTML=show?'<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;2&quot;><path d=&quot;M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94&quot;/><path d=&quot;M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19&quot;/><line x1=&quot;1&quot; y1=&quot;1&quot; x2=&quot;23&quot; y2=&quot;23&quot;/></svg>':'<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;2&quot;><path d=&quot;M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z&quot;/><circle cx=&quot;12&quot; cy=&quot;12&quot; r=&quot;3&quot;/></svg>'" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:0;color:var(--gray-500);width:18px;height:18px;display:flex;align-items:center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('empModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveEmployee()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>`;
    document.getElementById('empSearch').addEventListener('keydown', e => { if (e.key === 'Enter') this.searchEmployees(); });
  }

  _buildEmployeeRows(employees, isAdmin) {
    if (!employees.length) return `<tr><td colspan="${isAdmin?8:7}" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>`;
    return employees.map(e => `
      <tr>
        <td><span style="font-weight:600;color:var(--blue)">${e.code||''}</span></td>
        <td>${e.full_name||''}</td>
        <td>${e.department_name||''}</td>
        <td>${e.position_name||''}</td>
        <td style="color:var(--text-sub)">${e.email||''}</td>
        <td>${e.phone||''}</td>
        <td><span class="badge ${EMP_STATUS_LABELS[e.status]?.[0]||'badge-secondary'}">${EMP_STATUS_LABELS[e.status]?.[1]||e.status}</span>${
          e.contract_expired_warning ? `<br><span class="badge badge-warning" style="margin-top:3px" title="Nhân viên đang làm nhưng không còn hợp đồng hiệu lực">${ICONS.warning} HĐ hết hạn</span>` : ''
        }</td>
        ${isAdmin ? `<td>
          <button class="btn btn-sm btn-secondary btn-icon" title="Sửa" onclick="app.openEmployeeModal(${e.id})">${ICONS.edit}</button>
          <button class="btn btn-sm btn-danger btn-icon" title="Xóa" onclick="app.deleteEmployee(${e.id},'${(e.full_name||'').replace(/'/g,"\\'")}')">${ICONS.trash}</button>
        </td>` : ''}
      </tr>`).join('');
  }

  async searchEmployees() {
    const q = document.getElementById('empSearch').value.trim();
    const res = await this.api('GET', `/api/employees?search=${encodeURIComponent(q)}`);
    if (!res) return;
    document.getElementById('empTableBody').innerHTML = this._buildEmployeeRows(res.data||[], this.user?.role==='admin');
  }

  async loadPositions(deptId, selectedId = null) {
    const sel = document.getElementById('empPos');
    if (!deptId) { sel.innerHTML = '<option value="">-- Chọn chức vụ --</option>'; return; }
    const res = await this.api('GET', `/api/departments/${deptId}/positions`);
    sel.innerHTML = '<option value="">-- Chọn chức vụ --</option>' +
      (res?.data||[]).map(p => `<option value="${p.id}" ${p.id==selectedId?'selected':''}>${p.name}</option>`).join('');
  }

  async openEmployeeModal(id = null) {
    document.getElementById('empModalTitle').textContent = id ? 'Sửa nhân viên' : 'Thêm nhân viên';
    document.getElementById('empId').value = '';
    ['empCode','empName','empEmail','empPhone','empAddress','empUsername','empPassword'].forEach(f => {
      const el = document.getElementById(f); if (el) el.value = '';
    });
    document.getElementById('empDob').value = '';
    document.getElementById('empHireDate').value = '';
    document.getElementById('empStatus').value = 'active';
    document.getElementById('empGender').value = '';
    document.getElementById('empDept').value = '';
    document.getElementById('empPos').innerHTML = '<option value="">-- Chọn chức vụ --</option>';
    const acct = document.getElementById('empAccountSection');
    if (acct) acct.style.display = id ? 'none' : 'block';
    if (id) {
      const res = await this.api('GET', `/api/employees/${id}`);
      if (res?.data) {
        const e = res.data;
        document.getElementById('empId').value = e.id;
        document.getElementById('empCode').value = e.code||'';
        document.getElementById('empName').value = e.full_name||'';
        document.getElementById('empEmail').value = e.email||'';
        document.getElementById('empPhone').value = e.phone||'';
        document.getElementById('empAddress').value = e.address||'';
        document.getElementById('empDob').value = e.birth_date||'';
        document.getElementById('empHireDate').value = e.start_date||'';
        document.getElementById('empStatus').value = e.status||'active';
        document.getElementById('empGender').value = e.gender||'';
        document.getElementById('empDept').value = e.department_id||'';
        await this.loadPositions(e.department_id, e.position_id);
      }
    }
    document.getElementById('empModal').style.display = 'flex';
    this._setupAutocomplete('empCode', 'empCodeSuggestions');
  }

  async saveEmployee() {
    const id = document.getElementById('empId').value;
    const body = {
      code: document.getElementById('empCode').value.trim(),
      full_name: document.getElementById('empName').value.trim(),
      gender: document.getElementById('empGender').value || null,
      email: document.getElementById('empEmail').value.trim(),
      phone: document.getElementById('empPhone').value.trim(),
      address: document.getElementById('empAddress').value.trim(),
      birth_date: document.getElementById('empDob').value||null,
      start_date: document.getElementById('empHireDate').value||null,
      status: document.getElementById('empStatus').value,
      department_id: document.getElementById('empDept').value||null,
      position_id: document.getElementById('empPos').value||null,
    };
    if (!body.code||!body.full_name) { this.showNotification('Vui lòng nhập mã và họ tên nhân viên','error'); return; }
    if (!id) {
      body.username = document.getElementById('empUsername').value.trim();
      body.password = document.getElementById('empPassword').value;
      if (!body.username||!body.password) { this.showNotification('Vui lòng nhập tên đăng nhập và mật khẩu','error'); return; }
    }
    const res = id ? await this.api('PUT',`/api/employees/${id}`,body) : await this.api('POST','/api/employees',body);
    if (res?.success) {
      this.showNotification(id?'Cập nhật thành công':'Thêm nhân viên thành công','success');
      this.closeModal('empModal'); this.renderEmployees();
    } else this.showNotification(res?.message||'Lỗi lưu dữ liệu','error');
  }

  async deleteEmployee(id, name) {
    if (!confirm(`Xóa nhân viên "${name}"?`)) return;
    const res = await this.api('DELETE',`/api/employees/${id}`);
    if (res?.success) { this.showNotification('Đã xóa nhân viên','success'); this.renderEmployees(); }
    else this.showNotification(res?.message||'Lỗi xóa','error');
  }

  // ── PROFILE ────────────────────────────────────────────────────
  async renderProfile() {
    const c = document.getElementById('main-content');
    const isAdmin = this.user?.role === 'admin';

    if (isAdmin) {
      await this._renderAdminProfileRequests(c);
    } else {
      await this._renderUserProfile(c);
    }
  }

  async _renderUserProfile(c) {
    const [empRes, reqRes] = await Promise.all([
      this.api('GET', '/api/employees/me'),
      this.api('GET', '/api/profile-requests'),
    ]);
    if (!empRes?.data) {
      c.innerHTML = '<div class="card"><p style="color:var(--text-sub)">Không tìm thấy hồ sơ nhân viên.</p></div>';
      return;
    }
    const emp = empRes.data;
    this._profileEmpId = emp.id;
    const requests = reqRes?.data || [];
    const pendingFields = new Set(requests.filter(r => r.status === 'pending').map(r => r.field_name));

    const FIELD_LABELS = {
      full_name: 'Họ tên', birth_date: 'Ngày sinh',
      phone: 'Số điện thoại', email: 'Email',
      address: 'Địa chỉ', id_card: 'CMND/CCCD',
    };

    const fieldRow = (field, label, type = 'text') => {
      const isPending = pendingFields.has(field);
      return `<div class="form-group">
        <label>${label} ${isPending ? '<span class="badge badge-warning" style="font-size:10px;vertical-align:middle">Chờ duyệt</span>' : ''}</label>
        <div style="display:flex;gap:8px;align-items:center">
          <input type="${type}" value="${emp[field]||''}" disabled style="flex:1">
          ${isPending ? '' : `<button class="btn btn-sm btn-secondary" onclick="app.openProfileRequestModal('${field}','${label}','${(emp[field]||'').replace(/'/g,"\\'")}')">Yêu cầu đổi</button>`}
        </div>
      </div>`;
    };

    // Kiểm tra avatar pending
    const avatarPending = requests.find ? null : null; // sẽ check riêng
    const avatarRes = await this.api('GET', '/api/avatar/requests').catch(() => null);
    // Không có endpoint lấy avatar của mình, dùng employee data
    const avatarUrl = emp.avatar_url || null;

    const recentReqs = requests.slice(0, 5);
    const statusBadge = s => ({
      pending: '<span class="badge badge-warning">Chờ duyệt</span>',
      approved: '<span class="badge badge-success">Đã duyệt</span>',
      rejected: '<span class="badge badge-danger">Từ chối</span>',
    }[s] || s);

    c.innerHTML = `
      <div style="display:grid;grid-template-columns:280px 1fr;gap:18px;align-items:start">

        <!-- Cột trái: Avatar -->
        <div>
          <div class="card" style="text-align:center">
            <div style="margin-bottom:14px">
              <div id="avatarPreview" style="width:100px;height:100px;border-radius:50%;margin:0 auto 12px;overflow:hidden;background:var(--blue-light);display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700;color:var(--blue)">
                ${avatarUrl ? `<img src="${avatarUrl}" style="width:100%;height:100%;object-fit:cover">` : (emp.full_name||'?').charAt(0).toUpperCase()}
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">${emp.full_name||''}</div>
              <div style="font-size:12px;color:var(--text-sub);margin-top:2px">${emp.position_name||emp.department_name||'Nhân viên'}</div>
              <div style="font-size:12px;color:var(--blue);font-weight:600;margin-top:4px">${emp.code||''}</div>
            </div>
            <div style="border-top:1px solid var(--border);padding-top:14px">
              <label class="btn btn-secondary" style="cursor:pointer;width:100%;justify-content:center;margin-bottom:8px">
                ${ICONS.plus} Tải ảnh lên
                <input type="file" id="avatarInput" accept="image/jpeg,image/png,image/webp" style="display:none" onchange="app.uploadAvatar(this)">
              </label>
              <div id="avatarStatus" style="font-size:11.5px;color:var(--text-sub);text-align:center"></div>
              <div style="font-size:11px;color:var(--text-sub);margin-top:6px">JPG, PNG, WEBP · Tối đa 3MB<br>Ảnh sẽ được admin duyệt trước khi hiển thị</div>
            </div>
          </div>

          <div class="card">
            <div class="section-title" style="margin-bottom:12px">Thông tin cố định</div>
            <div class="info-grid" style="grid-template-columns:1fr">
              <div class="info-item"><div class="info-label">Mã nhân viên</div><div class="info-value">${emp.code||'—'}</div></div>
              <div class="info-item"><div class="info-label">Phòng ban</div><div class="info-value">${emp.department_name||'—'}</div></div>
              <div class="info-item"><div class="info-label">Chức vụ</div><div class="info-value">${emp.position_name||'—'}</div></div>
              <div class="info-item"><div class="info-label">Ngày vào làm</div><div class="info-value">${emp.start_date||'—'}</div></div>
            </div>
          </div>
        </div>

        <!-- Cột phải: Thông tin có thể yêu cầu đổi -->
        <div>
          <div class="card">
            <div class="section-header">
              <span class="section-title">Thông tin cá nhân</span>
              <span style="font-size:12px;color:var(--text-sub)">Nhấn "Yêu cầu đổi" để gửi yêu cầu chỉnh sửa</span>
            </div>
            ${fieldRow('full_name', 'Họ tên')}
            ${fieldRow('birth_date', 'Ngày sinh', 'date')}
            <div class="form-row">
              ${fieldRow('phone', 'Số điện thoại')}
              ${fieldRow('email', 'Email', 'email')}
            </div>
            ${fieldRow('address', 'Địa chỉ')}
            ${fieldRow('id_card', 'CMND/CCCD')}
          </div>

          ${recentReqs.length ? `<div class="card">
            <div class="section-title" style="margin-bottom:12px">Yêu cầu gần đây</div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Trường</th><th>Giá trị mới</th><th>Trạng thái</th><th>Ngày gửi</th></tr></thead>
                <tbody>
                  ${recentReqs.map(r => `<tr>
                    <td>${FIELD_LABELS[r.field_name]||r.field_name}</td>
                    <td>${r.new_value}</td>
                    <td>${statusBadge(r.status)}</td>
                    <td style="color:var(--text-sub)">${(r.created_at||'').split('T')[0]}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>` : ''}
        </div>
      </div>

      <!-- Modal yêu cầu đổi thông tin -->
      <div class="modal-overlay" id="profileReqModal" style="display:none">
        <div class="modal" style="max-width:440px">
          <div class="modal-header">
            <h3>Yêu cầu thay đổi thông tin</h3>
            <button class="modal-close" onclick="app.closeModal('profileReqModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="reqField">
            <div class="form-group">
              <label id="reqFieldLabel">Trường</label>
              <input type="text" id="reqOldValue" disabled>
            </div>
            <div class="form-group">
              <label>Giá trị mới *</label>
              <input type="text" id="reqNewValue" placeholder="Nhập giá trị mới">
            </div>
            <div class="form-group">
              <label>Lý do / Ghi chú</label>
              <textarea id="reqNote" rows="2" placeholder="Lý do thay đổi (không bắt buộc)"></textarea>
            </div>
            <div style="background:var(--yellow-light);border:1px solid var(--yellow);border-radius:8px;padding:10px 12px;font-size:12.5px;color:var(--text)">
              ${ICONS.warning} Yêu cầu sẽ được gửi đến admin để xét duyệt. Thông tin chỉ được cập nhật sau khi được duyệt.
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('profileReqModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.submitProfileRequest()">${ICONS.save} Gửi yêu cầu</button>
          </div>
        </div>
      </div>

      <!-- Section câu hỏi bảo mật -->
      <div class="card" style="margin-top:0" id="securityQuestionCard">
        <div class="section-header">
          <span class="section-title">${ICONS.key} Câu hỏi bảo mật</span>
          <span style="font-size:12px;color:var(--text-sub)">Dùng để xác minh khi quên mật khẩu</span>
        </div>
        <div id="sqStatus" style="margin-bottom:12px;font-size:13px;color:var(--text-sub)">Đang tải...</div>
        <div class="form-row">
          <div class="form-group" style="flex:2">
            <label>Câu hỏi bảo mật</label>
            <select id="sqQuestion">
              <option value="Tên trường tiểu học của bạn là gì?">Tên trường tiểu học của bạn là gì?</option>
              <option value="Tên thú cưng đầu tiên của bạn là gì?">Tên thú cưng đầu tiên của bạn là gì?</option>
              <option value="Tên thành phố bạn sinh ra là gì?">Tên thành phố bạn sinh ra là gì?</option>
              <option value="Tên người thầy/cô giáo đầu tiên của bạn?">Tên người thầy/cô giáo đầu tiên của bạn?</option>
              <option value="Món ăn yêu thích của bạn là gì?">Món ăn yêu thích của bạn là gì?</option>
            </select>
          </div>
          <div class="form-group" style="flex:1">
            <label>Câu trả lời</label>
            <input type="text" id="sqAnswer" placeholder="Nhập câu trả lời" autocomplete="off">
          </div>
        </div>
        <button class="btn btn-primary" onclick="app.saveSecurityQuestion()">${ICONS.save} Lưu câu hỏi bảo mật</button>
      </div>`;

    // Load trạng thái câu hỏi bảo mật hiện tại
    this.api('GET', `/api/auth/security-question?username=${encodeURIComponent(this.user.username)}`).then(res => {
      const el = document.getElementById('sqStatus');
      if (!el) return;
      if (res?.success) {
        el.innerHTML = `<span style="color:var(--green)">✓ Đã thiết lập:</span> <em>${res.question}</em>`;
      } else {
        el.innerHTML = `<span style="color:var(--orange)">⚠ Chưa thiết lập câu hỏi bảo mật</span>`;
      }
    });
  }

  openProfileRequestModal(field, label, currentValue) {
    document.getElementById('reqField').value = field;
    document.getElementById('reqFieldLabel').textContent = label + ' hiện tại';
    document.getElementById('reqOldValue').value = currentValue;
    document.getElementById('reqNewValue').value = '';
    document.getElementById('reqNote').value = '';
    document.getElementById('profileReqModal').style.display = 'flex';
  }

  async submitProfileRequest() {
    const field = document.getElementById('reqField').value;
    const newVal = document.getElementById('reqNewValue').value.trim();
    const note = document.getElementById('reqNote').value.trim();
    if (!newVal) { this.showNotification('Vui lòng nhập giá trị mới', 'error'); return; }
    const res = await this.api('POST', '/api/profile-requests', { field_name: field, new_value: newVal, note });
    if (res?.success) {
      this.showNotification('Đã gửi yêu cầu, chờ admin duyệt', 'success');
      this.closeModal('profileReqModal');
      this.renderProfile();
    } else {
      this.showNotification(res?.message || 'Lỗi gửi yêu cầu', 'error');
    }
  }

  async saveSecurityQuestion() {
    const question = document.getElementById('sqQuestion').value;
    const answer = document.getElementById('sqAnswer').value.trim();
    if (!answer) { this.showNotification('Vui lòng nhập câu trả lời', 'error'); return; }
    const res = await this.api('POST', '/api/auth/security-question', { question, answer });
    if (res?.success) {
      this.showNotification('Đã lưu câu hỏi bảo mật', 'success');
      document.getElementById('sqAnswer').value = '';
      const el = document.getElementById('sqStatus');
      if (el) el.innerHTML = `<span style="color:var(--green)">✓ Đã thiết lập:</span> <em>${question}</em>`;
    } else {
      this.showNotification(res?.message || 'Lỗi lưu câu hỏi bảo mật', 'error');
    }
  }

  async submitSetupSQ() {
    const question = document.getElementById('setupSQQuestion').value;
    const answer = document.getElementById('setupSQAnswer').value.trim();
    const errEl = document.getElementById('setupSQError');
    errEl.style.display = 'none';
    if (!answer) {
      errEl.style.display = 'block';
      errEl.textContent = 'Vui lòng nhập câu trả lời';
      return;
    }
    const res = await this.api('POST', '/api/auth/security-question', { question, answer });
    if (res?.success) {
      document.getElementById('setupSQModal').style.display = 'none';
      document.getElementById('setupSQAnswer').value = '';
      this.showNotification('Thiết lập câu hỏi bảo mật thành công', 'success');
    } else {
      errEl.style.display = 'block';
      errEl.textContent = res?.message || 'Lỗi thiết lập câu hỏi bảo mật';
    }
  }

  async uploadAvatar(input) {
    const file = input.files[0];
    if (!file) return;
    const statusEl = document.getElementById('avatarStatus');
    if (file.size > 3 * 1024 * 1024) {
      statusEl.textContent = 'File quá lớn, tối đa 3MB';
      statusEl.style.color = 'var(--red)';
      return;
    }
    statusEl.textContent = 'Đang tải lên...';
    statusEl.style.color = 'var(--text-sub)';
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const res = await fetch('/api/avatar/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${this.token}` },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        statusEl.textContent = 'Đã gửi, chờ admin duyệt';
        statusEl.style.color = 'var(--green)';
        // Hiện preview tạm
        const preview = document.getElementById('avatarPreview');
        if (preview) preview.innerHTML = `<img src="${data.data.preview}" style="width:100%;height:100%;object-fit:cover">`;
      } else {
        statusEl.textContent = data.message || 'Lỗi tải lên';
        statusEl.style.color = 'var(--red)';
      }
    } catch {
      statusEl.textContent = 'Lỗi kết nối';
      statusEl.style.color = 'var(--red)';
    }
    input.value = '';
  }

  async _renderAdminProfileRequests(c) {
    const [profileRes, avatarRes] = await Promise.all([
      this.api('GET', '/api/profile-requests'),
      this.api('GET', '/api/avatar/requests'),
    ]);
    const profileReqs = profileRes?.data || [];
    const avatarReqs = avatarRes?.data || [];
    const pendingProfile = profileReqs.filter(r => r.status === 'pending').length;
    const pendingAvatar = avatarReqs.filter(r => r.status === 'pending').length;

    const FIELD_LABELS = {
      full_name: 'Họ tên', birth_date: 'Ngày sinh',
      phone: 'Số điện thoại', email: 'Email',
      address: 'Địa chỉ', id_card: 'CMND/CCCD',
    };
    const statusBadge = s => ({
      pending: '<span class="badge badge-warning">Chờ duyệt</span>',
      approved: '<span class="badge badge-success">Đã duyệt</span>',
      rejected: '<span class="badge badge-danger">Từ chối</span>',
    }[s] || s);

    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <span class="section-title">Yêu cầu đổi thông tin cá nhân ${pendingProfile > 0 ? `<span class="badge badge-warning" style="margin-left:6px">${pendingProfile} chờ duyệt</span>` : ''}</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Nhân viên</th><th>Trường</th><th>Giá trị cũ</th><th>Giá trị mới</th><th>Ghi chú</th><th>Trạng thái</th><th>Ngày gửi</th><th>Thao tác</th></tr></thead>
            <tbody>
              ${profileReqs.length ? profileReqs.map(r => `<tr>
                <td><strong>${r.full_name}</strong><br><span style="font-size:11px;color:var(--text-sub)">${r.employee_code}</span></td>
                <td>${FIELD_LABELS[r.field_name]||r.field_name}</td>
                <td style="color:var(--text-sub)">${r.old_value||'—'}</td>
                <td><strong>${r.new_value}</strong></td>
                <td style="color:var(--text-sub);font-size:12px">${r.note||''}</td>
                <td>${statusBadge(r.status)}</td>
                <td style="color:var(--text-sub)">${(r.created_at||'').split('T')[0]}</td>
                <td>${r.status === 'pending' ? `
                  <button class="btn btn-sm btn-success" onclick="app.approveProfileReq(${r.id})">${ICONS.check} Duyệt</button>
                  <button class="btn btn-sm btn-danger" onclick="app.rejectProfileReq(${r.id})">${ICONS.x} Từ chối</button>
                ` : ''}</td>
              </tr>`).join('') : '<tr><td colspan="8" style="text-align:center;color:var(--text-sub);padding:24px">Không có yêu cầu nào</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="section-header">
          <span class="section-title">Yêu cầu đổi ảnh đại diện ${pendingAvatar > 0 ? `<span class="badge badge-warning" style="margin-left:6px">${pendingAvatar} chờ duyệt</span>` : ''}</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Nhân viên</th><th>Ảnh hiện tại</th><th>Ảnh mới</th><th>Trạng thái</th><th>Ngày gửi</th><th>Thao tác</th></tr></thead>
            <tbody>
              ${avatarReqs.length ? avatarReqs.map(r => `<tr>
                <td><strong>${r.full_name}</strong><br><span style="font-size:11px;color:var(--text-sub)">${r.employee_code}</span></td>
                <td>${r.current_avatar ? `<img src="${r.current_avatar}" style="width:40px;height:40px;border-radius:50%;object-fit:cover">` : '<span style="color:var(--text-sub)">Chưa có</span>'}</td>
                <td><img src="${r.avatar_path}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;cursor:pointer" onclick="window.open('${r.avatar_path}','_blank')" title="Nhấn để xem ảnh đầy đủ"></td>
                <td>${statusBadge(r.status)}</td>
                <td style="color:var(--text-sub)">${(r.created_at||'').split('T')[0]}</td>
                <td>${r.status === 'pending' ? `
                  <button class="btn btn-sm btn-success" onclick="app.approveAvatarReq(${r.id})">${ICONS.check} Duyệt</button>
                  <button class="btn btn-sm btn-danger" onclick="app.rejectAvatarReq(${r.id})">${ICONS.x} Từ chối</button>
                ` : ''}</td>
              </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--text-sub);padding:24px">Không có yêu cầu nào</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  async approveProfileReq(id) {
    const res = await this.api('PUT', `/api/profile-requests/${id}/approve`);
    if (res?.success) { this.showNotification('Đã duyệt và cập nhật thông tin', 'success'); this.renderProfile(); }
    else this.showNotification(res?.message || 'Lỗi', 'error');
  }

  async rejectProfileReq(id) {
    if (!confirm('Từ chối yêu cầu này?')) return;
    const res = await this.api('PUT', `/api/profile-requests/${id}/reject`);
    if (res?.success) { this.showNotification('Đã từ chối yêu cầu', 'success'); this.renderProfile(); }
    else this.showNotification(res?.message || 'Lỗi', 'error');
  }

  async approveAvatarReq(id) {
    const res = await this.api('PUT', `/api/avatar/requests/${id}/approve`);
    if (res?.success) { this.showNotification('Đã duyệt ảnh đại diện', 'success'); this.renderProfile(); }
    else this.showNotification(res?.message || 'Lỗi', 'error');
  }

  async rejectAvatarReq(id) {
    if (!confirm('Từ chối ảnh đại diện này?')) return;
    const res = await this.api('PUT', `/api/avatar/requests/${id}/reject`);
    if (res?.success) { this.showNotification('Đã từ chối ảnh đại diện', 'success'); this.renderProfile(); }
    else this.showNotification(res?.message || 'Lỗi', 'error');
  }

  async saveProfile() {
    // Không dùng nữa — thay bằng submitProfileRequest
  }

  // ── DEPARTMENTS ────────────────────────────────────────────────
  async renderDepartments() {
    const c = document.getElementById('main-content');
    const res = await this.api('GET', '/api/departments');
    if (!res) return;
    const depts = res.data || [];
    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <span class="section-title">Danh sách phòng ban</span>
          <button class="btn btn-primary" onclick="app.openDeptModal()">${ICONS.plus} Thêm phòng ban</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tên phòng ban</th><th>Mô tả</th><th>Số NV</th><th>Thao tác</th></tr></thead>
            <tbody id="deptTableBody">${this._buildDeptRows(depts)}</tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="deptModal" style="display:none">
        <div class="modal" style="max-width:780px;overflow:hidden">
          <div class="modal-header">
            <h3 id="deptModalTitle">Thêm phòng ban</h3>
            <button class="modal-close" onclick="app.closeModal('deptModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;height:320px;overflow:hidden;flex:none">
            <div style="display:flex;flex-direction:column;gap:0;overflow:hidden">
              <input type="hidden" id="deptId">
              <div class="form-group"><label>Tên phòng ban *</label>
                <input type="text" id="deptName" placeholder="VD: Phòng Kỹ thuật" list="deptNameSuggestions">
                <datalist id="deptNameSuggestions">
                  <option value="Phòng Kỹ thuật">
                  <option value="Phòng Nhân sự">
                  <option value="Phòng Kế toán">
                  <option value="Phòng Kinh doanh">
                  <option value="Phòng Marketing">
                  <option value="Phòng Hành chính">
                  <option value="Phòng Pháp lý">
                  <option value="Phòng Vận hành">
                  <option value="Phòng Sản xuất">
                  <option value="Ban Giám đốc">
                </datalist>
              </div>
              <div class="form-group" style="flex:1;display:flex;flex-direction:column"><label>Mô tả</label><textarea id="deptDesc" style="flex:1;resize:none" placeholder="Mô tả phòng ban"></textarea></div>
            </div>
            <div style="display:flex;flex-direction:column;height:100%;overflow:hidden">
              <label style="font-size:12.5px;font-weight:600;color:var(--gray-700);margin-bottom:5px">Chức vụ</label>
              <div style="display:flex;gap:8px;margin-bottom:8px;flex-shrink:0">
                <input type="text" id="newPosName" placeholder="Tên chức vụ mới" list="posNameSuggestions" style="flex:1;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-family:var(--font);font-size:13.5px;outline:none">
                <datalist id="posNameSuggestions">
                  <option value="Trưởng phòng">
                  <option value="Phó phòng">
                  <option value="Trưởng nhóm">
                  <option value="Leader">
                  <option value="Senior">
                  <option value="Junior">
                  <option value="Nhân viên">
                  <option value="Chuyên viên">
                  <option value="Thực tập sinh">
                  <option value="Kế toán trưởng">
                  <option value="Kế toán viên">
                  <option value="Giám đốc">
                  <option value="Phó giám đốc">
                </datalist>
                <button class="btn btn-primary" onclick="app.addPosition()">${ICONS.plus} Thêm</button>
              </div>
              <div id="posListArea" style="flex:1;overflow-y:auto;border:1px solid var(--border);border-radius:8px;min-height:0"></div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('deptModal')">Hủy</button>
            <button class="btn btn-primary" id="deptSaveBtn" onclick="app.saveDept()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>`;
  }

  _buildDeptRows(depts) {
    if (!depts.length) return '<tr><td colspan="4" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
    return depts.map(d => `
      <tr>
        <td><strong>${d.name}</strong></td>
        <td style="color:var(--text-sub)">${d.description||''}</td>
        <td>${d.employee_count||0}</td>
        <td>
          <button class="btn btn-sm btn-secondary btn-icon" title="Sửa" onclick="app.openDeptModal(${d.id},'${(d.name||'').replace(/'/g,"\\'")}','${(d.description||'').replace(/'/g,"\\'")}')"> ${ICONS.edit}</button>
          <button class="btn btn-sm btn-danger btn-icon" title="Xóa" onclick="app.deleteDept(${d.id},'${(d.name||'').replace(/'/g,"\\'")}')"> ${ICONS.trash}</button>
        </td>
      </tr>`).join('');
  }

  async openDeptModal(id=null,name='',desc='') {
    document.getElementById('deptModalTitle').textContent = id ? 'Sửa phòng ban' : 'Thêm phòng ban';
    document.getElementById('deptId').value = id||'';
    document.getElementById('deptName').value = name;
    document.getElementById('deptDesc').value = desc;
    document.getElementById('newPosName').value = '';

    if (id) {
      this._currentDeptId = id;
      this._pendingPositions = null;
      await this.refreshPositionList(id);
    } else {
      this._currentDeptId = null;
      this._pendingPositions = [];
      this._renderPendingPositions();
    }

    document.getElementById('deptModal').style.display = 'flex';
    this._setupAutocomplete('deptName', 'deptNameSuggestions');
    this._setupAutocomplete('newPosName', 'posNameSuggestions');

    const DEPT_DESC = {
      'Phòng Kỹ thuật':   'Phụ trách nghiên cứu, phát triển và vận hành các hệ thống kỹ thuật, công nghệ của công ty.',
      'Phòng Nhân sự':    'Quản lý tuyển dụng, đào tạo, chính sách lương thưởng và phúc lợi cho toàn bộ nhân viên.',
      'Phòng Kế toán':    'Quản lý tài chính, kế toán, báo cáo thuế và các nghiệp vụ tài chính của công ty.',
      'Phòng Kinh doanh': 'Phát triển thị trường, quản lý khách hàng và thực hiện các hoạt động bán hàng.',
      'Phòng Marketing':  'Xây dựng thương hiệu, lập kế hoạch và triển khai các chiến dịch truyền thông, quảng cáo.',
      'Phòng Hành chính': 'Quản lý văn phòng, hành chính tổng hợp, hỗ trợ hoạt động nội bộ của công ty.',
      'Phòng Pháp lý':    'Tư vấn pháp luật, soạn thảo và rà soát hợp đồng, đảm bảo tuân thủ quy định pháp lý.',
      'Phòng Vận hành':   'Điều phối và tối ưu hóa các quy trình vận hành, đảm bảo hoạt động kinh doanh thông suốt.',
      'Phòng Sản xuất':   'Quản lý dây chuyền sản xuất, kiểm soát chất lượng và đảm bảo tiến độ sản xuất.',
      'Ban Giám đốc':     'Hoạch định chiến lược, điều hành và giám sát toàn bộ hoạt động của công ty.',
    };
    const deptNameEl = document.getElementById('deptName');
    const deptDescEl = document.getElementById('deptDesc');
    deptNameEl.addEventListener('input', () => {
      const suggested = DEPT_DESC[deptNameEl.value.trim()];
      if (suggested && !deptDescEl.value.trim()) deptDescEl.value = suggested;
    });
  }

  async saveDept() {
    const id = document.getElementById('deptId').value;
    const body = { name: document.getElementById('deptName').value.trim(), description: document.getElementById('deptDesc').value.trim() };
    if (!id) body.code = `PB${Date.now()}`;
    if (!body.name) { this.showNotification('Vui lòng nhập tên phòng ban','error'); return; }
    const res = id ? await this.api('PUT',`/api/departments/${id}`,body) : await this.api('POST','/api/departments',body);
    if (res?.success) {
      const newId = res.data?.id;
      // Lưu các chức vụ pending (khi tạo mới)
      if (!id && newId && this._pendingPositions?.length) {
        await Promise.all(this._pendingPositions.map(name =>
          this.api('POST', `/api/departments/${newId}/positions`, { name })
        ));
        this._pendingPositions = null;
      }
      this.showNotification(id ? 'Cập nhật thành công' : 'Thêm phòng ban thành công', 'success');
      this.closeModal('deptModal');
      const dRes = await this.api('GET', '/api/departments');
      if (dRes?.data) document.getElementById('deptTableBody').innerHTML = this._buildDeptRows(dRes.data);
    } else {
      this.showNotification(res?.message||'Lỗi lưu dữ liệu','error');
    }
  }

  async deleteDept(id,name) {
    if (!confirm(`Xóa phòng ban "${name}"?`)) return;
    const res = await this.api('DELETE',`/api/departments/${id}`);
    if (res?.success) { this.showNotification('Đã xóa phòng ban','success'); this.renderDepartments(); }
    else this.showNotification(res?.message||'Không thể xóa phòng ban còn nhân viên','error');
  }

  async openPositions(deptId,deptName) {
    this._currentDeptId = deptId;
    document.getElementById('posDeptName').textContent = deptName;
    document.getElementById('newPosName').value = '';
    await this.refreshPositionList(deptId);
    document.getElementById('posModal').style.display = 'flex';
    this._setupAutocomplete('newPosName', 'posNameSuggestions');
  }

  async refreshPositionList(deptId) {
    const res = await this.api('GET',`/api/departments/${deptId}/positions`);
    const positions = res?.data||[];
    document.getElementById('posListArea').innerHTML = positions.length
      ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Tên chức vụ</th><th style="width:60px"></th></tr></thead><tbody>
          ${positions.map(p=>`<tr><td>${p.name}</td><td>
            <button class="btn btn-sm btn-danger btn-icon" onclick="app.deletePosition(${p.id})">${ICONS.trash}</button>
          </td></tr>`).join('')}
        </tbody></table></div>`
      : '<p style="color:var(--text-sub);font-size:13px;margin:0">Chưa có chức vụ nào</p>';
  }

  _renderPendingPositions() {
    const positions = this._pendingPositions || [];
    document.getElementById('posListArea').innerHTML = positions.length
      ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Tên chức vụ</th><th style="width:60px"></th></tr></thead><tbody>
          ${positions.map((name, i)=>`<tr><td>${name}</td><td>
            <button class="btn btn-sm btn-danger btn-icon" onclick="app._removePendingPosition(${i})">${ICONS.trash}</button>
          </td></tr>`).join('')}
        </tbody></table></div>`
      : '<p style="color:var(--text-sub);font-size:13px;margin:0">Chưa có chức vụ nào</p>';
  }

  _removePendingPosition(idx) {
    this._pendingPositions.splice(idx, 1);
    this._renderPendingPositions();
  }

  async addPosition() {
    const name = document.getElementById('newPosName').value.trim();
    if (!name) { this.showNotification('Vui lòng nhập tên chức vụ','error'); return; }
    if (this._pendingPositions !== null) {
      // Create mode: thêm vào mảng tạm
      if (this._pendingPositions.includes(name)) { this.showNotification('Chức vụ đã tồn tại','error'); return; }
      this._pendingPositions.push(name);
      document.getElementById('newPosName').value = '';
      this._renderPendingPositions();
    } else {
      // Edit mode: gọi API trực tiếp
      const res = await this.api('POST',`/api/departments/${this._currentDeptId}/positions`,{name});
      if (res?.success) { document.getElementById('newPosName').value=''; await this.refreshPositionList(this._currentDeptId); }
      else this.showNotification(res?.message||'Lỗi thêm chức vụ','error');
    }
  }

  async deletePosition(id) {
    if (!confirm('Xóa chức vụ này?')) return;
    const res = await this.api('DELETE',`/api/departments/${this._currentDeptId}/positions/${id}`);
    if (res?.success) await this.refreshPositionList(this._currentDeptId);
    else this.showNotification(res?.message||'Lỗi xóa chức vụ','error');
  }

  // ── ATTENDANCE ─────────────────────────────────────────────────
  async renderAttendance() {
    const c = document.getElementById('main-content');
    const isAdmin = this.user?.role === 'admin';
    const now = new Date(); const month = now.getMonth()+1; const year = now.getFullYear();

    if (!isAdmin) {
      // Nhân viên xem chấm công của mình
      const [empRes, todayRes] = await Promise.all([
        this.api('GET', '/api/employees/me'),
        this.api('GET', '/api/attendance/today'),
      ]);
      const emp = empRes?.data;
      if (!emp) { c.innerHTML = '<div class="card"><p style="color:var(--text-sub)">Không tìm thấy hồ sơ nhân viên.</p></div>'; return; }
      const todayRecord = todayRes?.data || null;
      const todayRecords = todayRes?.records || [];
      const todayShifts = todayRes?.shifts || [];
      const attRes = await this.api('GET', `/api/attendance?employeeId=${emp.id}&month=${month}&year=${year}`);
      const records = attRes?.data || [];
      const summary = attRes?.summary || {};

      // Widget check-in/check-out — hỗ trợ nhiều ca
      const hasOpenRecord = todayRecords.some(r => r.check_in && !r.check_out);
      const allDone = todayShifts.length > 0 && todayShifts.every(s =>
        todayRecords.some(r => r.shift_id === s.id && r.check_in && r.check_out)
      );

      // Danh sách ca hôm nay
      const shiftRows = todayShifts.length ? todayShifts.map(s => {
        const rec = todayRecords.find(r => r.shift_id === s.id);
        let badge = '';
        if (!rec || !rec.check_in) badge = '<span style="font-size:11px;color:var(--text-sub)">Chưa check-in</span>';
        else if (!rec.check_out) badge = `<span style="font-size:11px;color:var(--orange)">Đã vào ${rec.check_in} · chờ check-out</span>`;
        else badge = `<span style="font-size:11px;color:var(--green)">Vào ${rec.check_in} · Ra ${rec.check_out} · ${rec.work_hours||0}h</span>`;
        return `<div style="font-size:12.5px;color:var(--text-sub)">${s.name} (${s.check_in_time}–${s.check_out_time}): ${badge}</div>`;
      }).join('') : '<span style="font-size:12px;color:var(--text-sub)">Chưa có ca làm việc</span>';

      let checkinWidget = '';
      if (allDone) {
        checkinWidget = `<span style="font-size:13px;color:var(--green);font-weight:600">${ICONS.check} Hoàn thành tất cả ca hôm nay</span>`;
      } else if (hasOpenRecord) {
        checkinWidget = `
          <button class="btn btn-secondary" style="min-width:130px" onclick="app.doCheckout()">
            ${ICONS.clock} Check-out
          </button>`;
      } else {
        checkinWidget = `
          <button class="btn btn-primary" style="min-width:130px" onclick="app.doCheckin()">
            ${ICONS.check} Check-in
          </button>`;
      }

      c.innerHTML = `
        <div class="card" style="margin-bottom:18px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
            <div>
              <div style="font-weight:600;font-size:14px;margin-bottom:4px">Hôm nay — ${new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'})}</div>
              <div style="display:flex;flex-direction:column;gap:3px;margin-top:4px">${shiftRows}</div>
            </div>
            <div id="checkinWidgetArea">${checkinWidget}</div>
          </div>
        </div>
        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:18px">
          <div class="stat-card green"><div class="stat-icon-wrap green">${ICONS.check}</div><div class="stat-info"><div class="stat-value">${summary.present_days||0}</div><div class="stat-label">Có mặt</div></div></div>
          <div class="stat-card orange"><div class="stat-icon-wrap orange">${ICONS.clock}</div><div class="stat-info"><div class="stat-value">${summary.late_days||0}</div><div class="stat-label">Đi muộn</div></div></div>
          <div class="stat-card red"><div class="stat-icon-wrap red">${ICONS.x}</div><div class="stat-info"><div class="stat-value">${summary.absent_days||0}</div><div class="stat-label">Vắng mặt</div></div></div>
          <div class="stat-card blue"><div class="stat-icon-wrap blue">${ICONS.attendance}</div><div class="stat-info"><div class="stat-value">${summary.total||0}</div><div class="stat-label">Tổng bản ghi</div></div></div>
        </div>
        <div class="card">
          <div class="section-header">
            <span class="section-title">Chấm công của tôi</span>
            <div class="filter-bar">
              <input type="month" id="attMonth" value="${year}-${String(month).padStart(2,'0')}" class="search-input">
              <button class="btn btn-secondary" onclick="app.filterMyAttendance(${emp.id})">${ICONS.filter} Lọc</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Ngày</th><th>Giờ vào</th><th>Giờ ra</th><th>Số giờ</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead>
              <tbody id="attTableBody">${records.map(r=>`<tr>
                <td>${r.work_date||''}</td>
                <td>${r.check_in||'—'}</td><td>${r.check_out||'—'}</td>
                <td>${r.work_hours!=null?r.work_hours+'h':'—'}</td>
                <td>${attBadge(r.status)}</td>
                <td style="color:var(--text-sub)">${r.note||''}</td>
              </tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>'}</tbody>
            </table>
          </div>
        </div>`;
      return;
    }

    // Admin view
    const [attRes, empRes, shiftsRes, deptRes] = await Promise.all([
      this.api('GET',`/api/attendance?month=${month}&year=${year}`),
      this.api('GET','/api/employees'),
      this.api('GET','/api/shifts'),
      this.api('GET','/api/departments'),
    ]);
    const records = attRes?.data||[];
    const summary = attRes?.summary||{};
    const employees = empRes?.data||[];
    const shifts = shiftsRes?.data||[];
    const depts = deptRes?.data||[];
    const empOptions = employees.map(e=>`<option value="${e.id}">${e.full_name} (${e.code})</option>`).join('');
    const deptOptions = depts.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');

    // Bảng ca làm việc
    const shiftRows = shifts.length
      ? shifts.map(s=>`<tr>
          <td><strong>${s.name}</strong>${s.is_default?` <span class="badge badge-success" style="font-size:10px">Mặc định</span>`:''}</td>
          <td>${s.check_in_time} – ${s.check_out_time}</td>
          <td>${s.late_threshold} phút</td>
          <td>${s.department_name||'<span style="color:var(--text-sub)">Toàn công ty</span>'}</td>
          <td>
            <button class="btn btn-sm btn-secondary btn-icon" title="Sửa" onclick="app.openShiftModal(${s.id})">${ICONS.edit}</button>
            ${!s.is_default?`<button class="btn btn-sm btn-danger btn-icon" title="Xóa" onclick="app.deleteShift(${s.id},'${(s.name||'').replace(/'/g,"\\'")}')"> ${ICONS.trash}</button>`:''}
          </td>
        </tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;color:var(--text-sub);padding:24px">Chưa có ca làm việc</td></tr>';

    c.innerHTML = `
      <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:18px">
        <div class="stat-card green"><div class="stat-icon-wrap green">${ICONS.check}</div><div class="stat-info"><div class="stat-value">${summary.present_days||0}</div><div class="stat-label">Có mặt</div></div></div>
        <div class="stat-card orange"><div class="stat-icon-wrap orange">${ICONS.clock}</div><div class="stat-info"><div class="stat-value">${summary.late_days||0}</div><div class="stat-label">Đi muộn</div></div></div>
        <div class="stat-card red"><div class="stat-icon-wrap red">${ICONS.x}</div><div class="stat-info"><div class="stat-value">${summary.absent_days||0}</div><div class="stat-label">Vắng mặt</div></div></div>
        <div class="stat-card blue"><div class="stat-icon-wrap blue">${ICONS.attendance}</div><div class="stat-info"><div class="stat-value">${summary.total||0}</div><div class="stat-label">Tổng bản ghi</div></div></div>
      </div>

      <!-- Ca làm việc -->
      <div class="card" style="margin-bottom:18px">
        <div class="section-header">
          <span class="section-title">Ca làm việc</span>
          <button class="btn btn-primary" onclick="app.openShiftModal()">${ICONS.plus} Thêm ca</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tên ca</th><th>Giờ làm</th><th>Ngưỡng trễ</th><th>Áp dụng cho</th><th>Thao tác</th></tr></thead>
            <tbody>${shiftRows}</tbody>
          </table>
        </div>
      </div>

      <!-- Bảng chấm công -->
      <div class="card">
        <div class="section-header">
          <div class="filter-bar">
            <select id="attEmp" style="padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-family:var(--font);font-size:13.5px;outline:none;background:#fff">
              <option value="">-- Tất cả nhân viên --</option>${empOptions}
            </select>
            <input type="month" id="attMonth" value="${year}-${String(month).padStart(2,'0')}" class="search-input">
            <button class="btn btn-secondary" onclick="app.filterAttendance()">${ICONS.filter} Lọc</button>
          </div>
          <button class="btn btn-primary" onclick="app.openAttModal()">${ICONS.plus} Thêm chấm công</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Nhân viên</th><th>Ngày</th><th>Giờ vào</th><th>Giờ ra</th><th>Số giờ</th><th>Trạng thái</th><th>Ghi chú</th><th>Thao tác</th></tr></thead>
            <tbody id="attTableBody">${this._buildAttRows(records)}</tbody>
          </table>
        </div>
      </div>

      <!-- Modal chấm công -->
      <div class="modal-overlay" id="attModal" style="display:none">
        <div class="modal" style="max-width:480px">
          <div class="modal-header">
            <h3 id="attModalTitle">Thêm chấm công</h3>
            <button class="modal-close" onclick="app.closeModal('attModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="attId">
            <div class="form-group"><label>Nhân viên *</label>
              <select id="attEmpSel"><option value="">-- Chọn nhân viên --</option>${empOptions}</select>
            </div>
            <div class="form-group"><label>Ngày *</label><input type="date" id="attDate"></div>
            <div class="form-row">
              <div class="form-group"><label>Giờ vào</label><input type="time" id="attIn"></div>
              <div class="form-group"><label>Giờ ra</label><input type="time" id="attOut"></div>
            </div>
            <div class="form-group"><label>Trạng thái *</label>
              <select id="attStatus">
                <option value="present">Có mặt</option>
                <option value="late">Đi muộn</option>
                <option value="absent">Vắng mặt</option>
                <option value="holiday">Nghỉ lễ</option>
              </select>
            </div>
            <div class="form-group"><label>Ghi chú</label><input type="text" id="attNote" placeholder="Ghi chú"></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('attModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveAttendance()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>

      <!-- Modal ca làm việc -->
      <div class="modal-overlay" id="shiftModal" style="display:none">
        <div class="modal" style="max-width:460px">
          <div class="modal-header">
            <h3 id="shiftModalTitle">Thêm ca làm việc</h3>
            <button class="modal-close" onclick="app.closeModal('shiftModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="shiftId">
            <div class="form-group"><label>Tên ca *</label>
              <select id="shiftName">
                <option value="">-- Chọn ca --</option>
                <option value="Ca hành chính">Ca hành chính</option>
                <option value="Ca sáng">Ca sáng</option>
                <option value="Ca chiều">Ca chiều</option>
                <option value="Ca tối">Ca tối</option>
                <option value="Ca đêm">Ca đêm</option>
                <option value="Ca linh hoạt">Ca linh hoạt</option>
                <option value="Ca cuối tuần">Ca cuối tuần</option>
              </select>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Giờ bắt đầu *</label>
                <input type="time" id="shiftIn" value="08:00">
              </div>
              <div class="form-group"><label>Giờ kết thúc *</label>
                <input type="time" id="shiftOut" value="17:30">
              </div>
            </div>
            <div class="form-group"><label>Ngưỡng đi muộn (phút)</label>
              <select id="shiftLate">
                <option value="0">0 phút (không cho phép trễ)</option>
                <option value="5">5 phút</option>
                <option value="10">10 phút</option>
                <option value="15" selected>15 phút</option>
                <option value="20">20 phút</option>
                <option value="30">30 phút</option>
              </select>
            </div>
            <div class="form-group"><label>Áp dụng cho phòng ban</label>
              <select id="shiftDept">
                <option value="">Toàn công ty</option>${deptOptions}
              </select>
            </div>
            <div class="form-group" style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" id="shiftDefault" style="width:16px;height:16px">
              <label for="shiftDefault" style="margin:0;cursor:pointer">Đặt làm ca mặc định</label>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('shiftModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveShift()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>`;
  }

  _buildAttRows(records) {
    if (!records.length) return '<tr><td colspan="8" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
    return records.map(r=>`
      <tr>
        <td>${r.full_name||''}</td><td>${r.work_date||''}</td>
        <td>${r.check_in||'—'}</td><td>${r.check_out||'—'}</td>
        <td>${r.work_hours!=null?r.work_hours+'h':'—'}</td>
        <td>${attBadge(r.status)}</td>
        <td style="color:var(--text-sub)">${r.note||''}</td>
        <td><button class="btn btn-sm btn-secondary btn-icon" title="Sửa" onclick="app.openAttModal(${r.id})">${ICONS.edit}</button></td>
      </tr>`).join('');
  }

  async filterAttendance() {
    const empId = document.getElementById('attEmp').value;
    const monthVal = document.getElementById('attMonth').value;
    let url = '/api/attendance?';
    if (monthVal) { const [y,m] = monthVal.split('-'); url+=`month=${m}&year=${y}&`; }
    if (empId) url+=`employeeId=${empId}`;
    const res = await this.api('GET',url);
    const summary = res?.summary||{};
    document.getElementById('attTableBody').innerHTML = this._buildAttRows(res?.data||[]);
  }

  async doCheckin() {
    const btn = document.querySelector('#checkinWidgetArea button');
    if (btn) { btn.disabled = true; btn.textContent = 'Đang xử lý...'; }
    const res = await this.api('POST', '/api/attendance/checkin');
    if (res?.success) {
      const statusMsg = res.status === 'late' ? 'Đã check-in (đi muộn)' : 'Đã check-in thành công';
      this.showNotification(statusMsg, res.status === 'late' ? 'warning' : 'success');
      this.renderAttendance();
    } else {
      this.showNotification(res?.message || 'Lỗi check-in', 'error');
      if (btn) { btn.disabled = false; btn.innerHTML = `${ICONS.check} Check-in`; }
    }
  }

  async doCheckout() {
    const btn = document.querySelector('#checkinWidgetArea button');
    if (btn) { btn.disabled = true; btn.textContent = 'Đang xử lý...'; }
    const res = await this.api('POST', '/api/attendance/checkout');
    if (res?.success) {
      this.showNotification('Đã check-out thành công', 'success');
      this.renderAttendance();
    } else {
      this.showNotification(res?.message || 'Lỗi check-out', 'error');
      if (btn) { btn.disabled = false; btn.innerHTML = `${ICONS.clock} Check-out`; }
    }
  }

  async filterMyAttendance(empId) {
    const monthVal = document.getElementById('attMonth').value;
    let url = `/api/attendance?employeeId=${empId}`;
    if (monthVal) { const [y,m] = monthVal.split('-'); url+=`&month=${m}&year=${y}`; }
    const res = await this.api('GET',url);
    document.getElementById('attTableBody').innerHTML = (res?.data||[]).map(r=>`<tr>
      <td>${r.work_date||''}</td>
      <td>${r.check_in||'—'}</td><td>${r.check_out||'—'}</td>
      <td>${r.work_hours!=null?r.work_hours+'h':'—'}</td>
      <td>${attBadge(r.status)}</td>
      <td style="color:var(--text-sub)">${r.note||''}</td>
    </tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
  }

  async openAttModal(id=null) {
    document.getElementById('attModalTitle').textContent = id?'Sửa chấm công':'Thêm chấm công';
    document.getElementById('attId').value='';
    document.getElementById('attEmpSel').value='';
    document.getElementById('attDate').value=new Date().toISOString().split('T')[0];
    document.getElementById('attIn').value='';
    document.getElementById('attOut').value='';
    document.getElementById('attStatus').value='present';
    document.getElementById('attNote').value='';
    if (id) {
      const res = await this.api('GET',`/api/attendance/${id}`);
      const r = res?.data;
      if (r) {
        document.getElementById('attId').value=r.id;
        document.getElementById('attEmpSel').value=r.employee_id;
        document.getElementById('attDate').value=r.work_date;
        document.getElementById('attIn').value=r.check_in||'';
        document.getElementById('attOut').value=r.check_out||'';
        document.getElementById('attStatus').value=r.status||'present';
        document.getElementById('attNote').value=r.note||'';
      }
    }
    document.getElementById('attModal').style.display='flex';
  }

  async saveAttendance() {
    const id = document.getElementById('attId').value;
    const body = {
      employee_id: document.getElementById('attEmpSel').value,
      work_date: document.getElementById('attDate').value,
      check_in: document.getElementById('attIn').value||null,
      check_out: document.getElementById('attOut').value||null,
      status: document.getElementById('attStatus').value,
      note: document.getElementById('attNote').value.trim(),
    };
    if (!body.employee_id||!body.work_date) { this.showNotification('Vui lòng chọn nhân viên và ngày','error'); return; }
    const res = id ? await this.api('PUT',`/api/attendance/${id}`,body) : await this.api('POST','/api/attendance',body);
    if (res?.success) { this.showNotification('Lưu chấm công thành công','success'); this.closeModal('attModal'); this.renderAttendance(); }
    else this.showNotification(res?.message||'Lỗi lưu dữ liệu','error');
  }

  async openShiftModal(id = null) {
    document.getElementById('shiftModalTitle').textContent = id ? 'Sửa ca làm việc' : 'Thêm ca làm việc';
    document.getElementById('shiftId').value = '';
    document.getElementById('shiftName').value = '';
    document.getElementById('shiftIn').value = '08:00';
    document.getElementById('shiftOut').value = '17:30';
    document.getElementById('shiftLate').value = '15';
    document.getElementById('shiftDept').value = '';
    document.getElementById('shiftDefault').checked = false;
    if (id) {
      const res = await this.api('GET', '/api/shifts');
      const shift = (res?.data || []).find(s => s.id === id);
      if (shift) {
        document.getElementById('shiftId').value = shift.id;
        // Nếu tên ca không có trong options thì thêm vào
        const nameSelect = document.getElementById('shiftName');
        if (![...nameSelect.options].some(o => o.value === shift.name)) {
          const opt = document.createElement('option');
          opt.value = shift.name; opt.textContent = shift.name;
          nameSelect.appendChild(opt);
        }
        nameSelect.value = shift.name;
        document.getElementById('shiftIn').value = shift.check_in_time;
        document.getElementById('shiftOut').value = shift.check_out_time;
        document.getElementById('shiftLate').value = shift.late_threshold ?? 15;
        document.getElementById('shiftDept').value = shift.department_id || '';
        document.getElementById('shiftDefault').checked = !!shift.is_default;
      }
    }
    document.getElementById('shiftModal').style.display = 'flex';
  }

  async saveShift() {
    const id = document.getElementById('shiftId').value;
    const body = {
      name: document.getElementById('shiftName').value.trim(),
      check_in_time: document.getElementById('shiftIn').value,
      check_out_time: document.getElementById('shiftOut').value,
      late_threshold: parseInt(document.getElementById('shiftLate').value) || 15,
      department_id: document.getElementById('shiftDept').value || null,
      is_default: document.getElementById('shiftDefault').checked,
    };
    if (!body.name || !body.check_in_time || !body.check_out_time) {
      this.showNotification('Vui lòng nhập đầy đủ thông tin ca', 'error'); return;
    }
    const res = id
      ? await this.api('PUT', `/api/shifts/${id}`, body)
      : await this.api('POST', '/api/shifts', body);
    if (res?.success) {
      this.showNotification(id ? 'Cập nhật ca thành công' : 'Thêm ca thành công', 'success');
      this.closeModal('shiftModal');
      this.renderAttendance();
    } else {
      this.showNotification(res?.message || 'Lỗi lưu ca', 'error');
    }
  }

  async deleteShift(id, name) {
    if (!confirm(`Xóa ca "${name}"?`)) return;
    const res = await this.api('DELETE', `/api/shifts/${id}`);
    if (res?.success) { this.showNotification('Đã xóa ca làm việc', 'success'); this.renderAttendance(); }
    else this.showNotification(res?.message || 'Lỗi xóa ca', 'error');
  }

  // ── LEAVES ─────────────────────────────────────────────────────
  async renderLeaves() {
    const c = document.getElementById('main-content');
    const isAdmin = this.user?.role==='admin';
    const res = await this.api('GET', isAdmin?'/api/leaves':'/api/leaves/my');
    const leaves = res?.data||[];
    const badge = s => leaveBadge(s);
    const leaveTypeLabel = t => LEAVE_TYPE_LABELS[t] || t || '';
    const buildRows = (list) => list.map(l=>`<tr>
      ${isAdmin?`<td><strong>${l.full_name||''}</strong><br><span style="font-size:11px;color:var(--text-sub)">${l.employee_code||''}</span></td>`:''}
      <td><span class="badge badge-secondary">${leaveTypeLabel(l.leave_type)}</span></td>
      <td>${l.start_date||''}</td><td>${l.end_date||''}</td>
      <td style="color:var(--text-sub);max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${l.reason||''}</td>
      <td>${badge(l.status)}</td>
      ${isAdmin?`<td>${l.status==='pending'?`
        <button class="btn btn-sm btn-success" onclick="app.approveLeave(${l.id})">${ICONS.check} Duyệt</button>
        <button class="btn btn-sm btn-danger" onclick="app.rejectLeave(${l.id})">${ICONS.x} Từ chối</button>`:''}</td>`:''}
    </tr>`).join('')||`<tr><td colspan="${isAdmin?7:5}" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>`;

    // Stats
    const pending = leaves.filter(l=>l.status==='pending').length;
    const approved = leaves.filter(l=>l.status==='approved').length;
    const rejected = leaves.filter(l=>l.status==='rejected').length;

    c.innerHTML = `
      ${isAdmin?`<div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:18px">
        <div class="stat-card orange"><div class="stat-icon-wrap orange">${ICONS.clock}</div><div class="stat-info"><div class="stat-value">${pending}</div><div class="stat-label">Chờ duyệt</div></div></div>
        <div class="stat-card green"><div class="stat-icon-wrap green">${ICONS.check}</div><div class="stat-info"><div class="stat-value">${approved}</div><div class="stat-label">Đã duyệt</div></div></div>
        <div class="stat-card red"><div class="stat-icon-wrap red">${ICONS.x}</div><div class="stat-info"><div class="stat-value">${rejected}</div><div class="stat-label">Từ chối</div></div></div>
      </div>`:''}
      <div class="card">
        <div class="section-header">
          <span class="section-title">${isAdmin?'Tất cả đơn nghỉ phép':'Đơn nghỉ phép của tôi'}</span>
          <button class="btn btn-primary" onclick="app.openLeaveModal()">${ICONS.plus} Tạo đơn nghỉ</button>
        </div>
        ${isAdmin?`<div class="filter-bar" style="margin-bottom:14px">
          <select id="leaveStatusFilter" style="padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-family:var(--font);font-size:13.5px;outline:none;background:#fff">
            <option value="">-- Tất cả trạng thái --</option>
            <option value="pending">Chờ duyệt</option>
            <option value="approved">Đã duyệt</option>
            <option value="rejected">Từ chối</option>
          </select>
          <button class="btn btn-secondary" onclick="app.filterLeaves()">${ICONS.filter} Lọc</button>
        </div>`:''}
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>
              ${isAdmin?'<th>Nhân viên</th>':''}
              <th>Loại nghỉ</th><th>Từ ngày</th><th>Đến ngày</th><th>Lý do</th><th>Trạng thái</th>
              ${isAdmin?'<th>Thao tác</th>':''}
            </tr></thead>
            <tbody id="leaveTableBody">${buildRows(leaves)}</tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="leaveModal" style="display:none">
        <div class="modal" style="max-width:480px">
          <div class="modal-header">
            <h3>Tạo đơn nghỉ phép</h3>
            <button class="modal-close" onclick="app.closeModal('leaveModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <div class="form-group"><label>Loại nghỉ phép</label>
              <select id="leaveType">
                <option value="annual">Nghỉ phép năm</option>
                <option value="sick">Nghỉ ốm</option>
                <option value="personal">Nghỉ việc riêng</option>
                <option value="other">Khác</option>
              </select>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Từ ngày *</label><input type="date" id="leaveStart"></div>
              <div class="form-group"><label>Đến ngày *</label><input type="date" id="leaveEnd"></div>
            </div>
            <div class="form-group"><label>Lý do *</label><textarea id="leaveReason" rows="3" placeholder="Lý do nghỉ phép"></textarea></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('leaveModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveLeave()">${ICONS.save} Gửi đơn</button>
          </div>
        </div>
      </div>`;
  }

  openLeaveModal() {
    document.getElementById('leaveType').value='annual';
    document.getElementById('leaveStart').value='';
    document.getElementById('leaveEnd').value='';
    document.getElementById('leaveReason').value='';
    document.getElementById('leaveModal').style.display='flex';
  }

  async saveLeave() {
    const body = { leave_type:document.getElementById('leaveType').value, start_date:document.getElementById('leaveStart').value, end_date:document.getElementById('leaveEnd').value, reason:document.getElementById('leaveReason').value.trim() };
    if (!body.start_date||!body.end_date||!body.reason) { this.showNotification('Vui lòng điền đầy đủ thông tin','error'); return; }
    const res = await this.api('POST','/api/leaves',body);
    if (res?.success) { this.showNotification('Gửi đơn nghỉ phép thành công','success'); this.closeModal('leaveModal'); this.renderLeaves(); }
    else this.showNotification(res?.message||'Lỗi gửi đơn','error');
  }

  async approveLeave(id) {
    if (!confirm('Duyệt đơn nghỉ phép này?')) return;
    const res = await this.api('PUT',`/api/leaves/${id}/approve`);
    if (res?.success) { this.showNotification('Đã duyệt đơn','success'); this.renderLeaves(); this._loadNotifBadge(); }
    else this.showNotification(res?.message||'Lỗi','error');
  }

  async rejectLeave(id) {
    if (!confirm('Từ chối đơn nghỉ phép này?')) return;
    const res = await this.api('PUT',`/api/leaves/${id}/reject`);
    if (res?.success) { this.showNotification('Đã từ chối đơn','success'); this.renderLeaves(); this._loadNotifBadge(); }
    else this.showNotification(res?.message||'Lỗi','error');
  }

  async filterLeaves() {
    const status = document.getElementById('leaveStatusFilter').value;
    const res = await this.api('GET', status?`/api/leaves?status=${status}`:'/api/leaves');
    const leaves = res?.data||[];
    document.getElementById('leaveTableBody').innerHTML = leaves.map(l=>`<tr>
      <td><strong>${l.full_name||''}</strong><br><span style="font-size:11px;color:var(--text-sub)">${l.employee_code||''}</span></td>
      <td><span class="badge badge-secondary">${LEAVE_TYPE_LABELS[l.leave_type]||l.leave_type||''}</span></td>
      <td>${l.start_date||''}</td><td>${l.end_date||''}</td>
      <td style="color:var(--text-sub)">${l.reason||''}</td><td>${leaveBadge(l.status)}</td>
      <td>${l.status==='pending'?`
        <button class="btn btn-sm btn-success" onclick="app.approveLeave(${l.id})">${ICONS.check} Duyệt</button>
        <button class="btn btn-sm btn-danger" onclick="app.rejectLeave(${l.id})">${ICONS.x} Từ chối</button>`:''}</td>
    </tr>`).join('')||'<tr><td colspan="7" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
  }

  // ── CONTRACTS ──────────────────────────────────────────────────
  async renderContracts() {
    const c = document.getElementById('main-content');
    const [conRes, empRes] = await Promise.all([this.api('GET','/api/contracts'), this.api('GET','/api/employees')]);
    const contracts = conRes?.data||[];
    const employees = empRes?.data||[];
    const empOptions = employees.map(e=>`<option value="${e.id}">${e.full_name} (${e.code})</option>`).join('');
    const badge = s => contractBadge(s);
    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div class="filter-bar">
            <select id="conStatusFilter" style="padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-family:var(--font);font-size:13.5px;outline:none;background:#fff">
              <option value="">-- Tất cả trạng thái --</option>
              <option value="active">Còn hiệu lực</option>
              <option value="expired">Hết hạn</option>
              <option value="terminated">Đã chấm dứt</option>
            </select>
            <button class="btn btn-secondary" onclick="app.filterContracts()">${ICONS.filter} Lọc</button>
          </div>
          <button class="btn btn-primary" onclick="app.openContractModal()">${ICONS.plus} Thêm hợp đồng</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Số HĐ</th><th>Nhân viên</th><th>Loại HĐ</th><th>Thời hạn</th><th>Lương cơ bản</th><th>Phụ cấp</th><th>Trả lương</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody id="conTableBody">${this._buildContractRows(contracts, badge)}</tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="conModal" style="display:none">
        <div class="modal" style="max-width:620px">
          <div class="modal-header">
            <h3 id="conModalTitle">Thêm hợp đồng</h3>
            <button class="modal-close" onclick="app.closeModal('conModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body" style="overflow-y:auto">
            <input type="hidden" id="conId">

            <div style="font-weight:600;font-size:13px;color:var(--text-sub);text-transform:uppercase;letter-spacing:.5px;margin-bottom:10px">Thông tin hợp đồng</div>
            <div class="form-row">
              <div class="form-group" style="flex:1"><label>Số hợp đồng *</label>
                <input type="text" id="conCode" placeholder="VD: HDLD/2026/001">
              </div>
              <div class="form-group" style="flex:1"><label>Nhân viên *</label>
                <select id="conEmp"><option value="">-- Chọn nhân viên --</option>${empOptions}</select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Loại hợp đồng</label>
                <select id="conType">
                  <option value="probation">Thử việc</option>
                  <option value="fixed_term">Có thời hạn</option>
                  <option value="indefinite">Không thời hạn</option>
                </select>
              </div>
              <div class="form-group"><label>Ngày bắt đầu *</label><input type="date" id="conStart"></div>
              <div class="form-group"><label>Ngày kết thúc</label><input type="date" id="conEnd"></div>
            </div>

            <div style="font-weight:600;font-size:13px;color:var(--text-sub);text-transform:uppercase;letter-spacing:.5px;margin:14px 0 10px">Lương & phụ cấp</div>
            <div class="form-row">
              <div class="form-group"><label>Lương cơ bản *</label>
                <input type="number" id="conSalary" placeholder="VD: 10000000" min="0">
              </div>
              <div class="form-group"><label>Tổng phụ cấp</label>
                <input type="number" id="conAllowances" placeholder="0" min="0">
                <span style="font-size:11.5px;color:var(--text-sub);margin-top:3px;display:block">Dùng khi tạo tự động bảng lương</span>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group" style="flex:2"><label>Hình thức trả lương</label>
                <select id="conPayMethod">
                  <option value="Chuyển khoản">Chuyển khoản</option>
                  <option value="Tiền mặt">Tiền mặt</option>
                </select>
              </div>
              <div class="form-group" style="flex:1"><label>Ngày trả lương</label>
                <input type="number" id="conPayDay" placeholder="5" min="1" max="28" value="5">
                <span style="font-size:11.5px;color:var(--text-sub);margin-top:3px;display:block">Ngày trong tháng</span>
              </div>
            </div>

            <div style="font-weight:600;font-size:13px;color:var(--text-sub);text-transform:uppercase;letter-spacing:.5px;margin:14px 0 10px">Ký kết & đính kèm</div>
            <div class="form-row">
              <div class="form-group"><label>Người ký (đại diện)</label>
                <input type="text" id="conSignedBy" placeholder="VD: Nguyễn Văn A - Giám đốc">
              </div>
              <div class="form-group"><label>Ngày ký</label>
                <input type="date" id="conSignedAt">
              </div>
            </div>
            <div class="form-group"><label>Link file hợp đồng</label>
              <input type="text" id="conAttachment" placeholder="https://... hoặc đường dẫn nội bộ">
            </div>
            <div class="form-group"><label>Ghi chú</label>
              <textarea id="conNote" rows="2" placeholder="Ghi chú thêm về hợp đồng"></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('conModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveContract()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>
      <div class="modal-overlay" id="salaryHistoryModal" style="display:none">
        <div class="modal" style="max-width:560px">
          <div class="modal-header">
            <h3>Lịch sử lương — <span id="salaryHistoryName"></span></h3>
            <button class="modal-close" onclick="app.closeModal('salaryHistoryModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body" style="display:flex;flex-direction:column;height:420px;overflow:hidden">
            <div style="background:var(--blue-light);border-radius:8px;padding:10px 14px;margin-bottom:10px;font-size:13px;color:var(--text);flex-shrink:0">
              ${ICONS.warning} Lương mới phải &ge; lương hợp đồng gốc. Mức lương hiện hành sẽ được dùng khi nhập bảng lương.
            </div>
            <div id="salaryHistoryList" style="flex:1;overflow-y:auto;min-height:0;margin-bottom:10px"></div>
            <div style="border-top:1px solid var(--border);padding-top:12px;flex-shrink:0">
              <div style="font-weight:600;font-size:13.5px;margin-bottom:10px;color:var(--text)">Ghi nhận điều chỉnh lương</div>
              <input type="hidden" id="shEmpId">
              <div class="form-row">
                <div class="form-group"><label>Lương mới *</label><input type="number" id="shSalary" placeholder="VD: 12000000" min="0"></div>
                <div class="form-group"><label>Ngày hiệu lực *</label><input type="date" id="shDate" value="${new Date().toISOString().split('T')[0]}"></div>
              </div>
              <div class="form-group"><label>Lý do</label><input type="text" id="shReason" placeholder="VD: Tăng lương định kỳ, thăng chức..."></div>
              <button class="btn btn-primary" onclick="app.saveSalaryHistory()">${ICONS.plus} Ghi nhận</button>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('salaryHistoryModal')">Đóng</button>
          </div>
        </div>
      </div>`;
    this._empOptionsForContract = empOptions;

    // Thêm modal gia hạn vào DOM (chỉ một lần)
    if (!document.getElementById('renewModal')) {
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="modal-overlay" id="renewModal" style="display:none">
          <div class="modal" style="max-width:480px">
            <div class="modal-header">
              <h3>Gia hạn hợp đồng</h3>
              <button class="modal-close" onclick="app.closeModal('renewModal')">${ICONS.x}</button>
            </div>
            <div class="modal-body">
              <input type="hidden" id="renewContractId">
              <div style="background:var(--blue-light);border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:var(--text)">
                Gia hạn từ: <strong id="renewOldCode"></strong><br>
                <span style="color:var(--text-sub)">Hợp đồng mới tạo tự động. Hợp đồng cũ chuyển sang <em>Hết hạn</em>.</span>
              </div>
              <div class="form-group"><label>Loại hợp đồng mới</label>
                <select id="renewType" onchange="app._toggleRenewEndDate()">
                  <option value="fixed_term">Có thời hạn</option>
                  <option value="indefinite">Không thời hạn</option>
                  <option value="probation">Thử việc</option>
                </select>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Ngày bắt đầu *</label>
                  <input type="date" id="renewStart">
                </div>
                <div class="form-group" id="renewEndGroup"><label>Ngày kết thúc *</label>
                  <input type="date" id="renewEnd">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Lương cơ bản</label>
                  <input type="number" id="renewSalary" min="0" placeholder="Giữ nguyên nếu để trống">
                </div>
                <div class="form-group"><label>Tổng phụ cấp</label>
                  <input type="number" id="renewAllowances" min="0" placeholder="0">
                </div>
              </div>
              <div id="renewError" class="auth-error" style="display:none"></div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="app.closeModal('renewModal')">Hủy</button>
              <button class="btn btn-primary" onclick="app.saveRenew()">${ICONS.save} Xác nhận gia hạn</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(wrap.firstElementChild);
    }
  }

  _buildContractRows(contracts, badge) {
    if (!contracts.length) return '<tr><td colspan="9" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
    const fmt = n => n ? fmtMoney(n) : '—';
    return contracts.map(c => `
      <tr>
        <td><span style="font-size:12px;font-weight:600;color:var(--blue)">${c.code||'—'}</span></td>
        <td>${c.full_name||''}</td>
        <td>${CONTRACT_TYPE_LABELS[c.contract_type]||c.contract_type||''}</td>
        <td style="font-size:12.5px">${c.start_date||''}<br><span style="color:var(--text-sub)">${c.end_date ? '→ ' + c.end_date : '∞ Không thời hạn'}</span></td>
        <td>${fmt(c.salary_base)}</td>
        <td>${fmt(c.allowances)}</td>
        <td style="font-size:12px;color:var(--text-sub)">${c.payment_method||'Chuyển khoản'}<br>Ngày ${c.payment_day||5}</td>
        <td>${badge(c.status)}${
          c.status === 'expired' && c.employee_status === 'active'
            ? `<br><span class="badge badge-warning" title="Nhân viên đang làm nhưng hợp đồng đã hết hạn — cần gia hạn">${ICONS.warning} Cần gia hạn</span>`
            : c.status === 'active' && c.employee_status === 'inactive'
            ? `<br><span class="badge badge-warning" title="Hợp đồng còn hiệu lực nhưng nhân viên đã nghỉ việc">${ICONS.warning} NV đã nghỉ</span>`
            : ''
        }</td>
        <td>
          <button class="btn btn-sm btn-secondary btn-icon" title="Sửa hợp đồng" onclick="app.openContractModal(${c.id})">${ICONS.edit}</button>
          <button class="btn btn-sm btn-secondary" title="Lịch sử lương" onclick="app.openSalaryHistory(${c.employee_id},'${(c.full_name||'').replace(/'/g,"\\'")}',${c.salary_base||0})">${ICONS.money} Lương</button>
          ${c.status !== 'terminated' ? `<button class="btn btn-sm btn-success" title="Gia hạn hợp đồng" onclick="app.openRenewModal(${c.id},'${c.code}','${c.contract_type}',${c.salary_base||0},${c.allowances||0})">${ICONS.plus} Gia hạn</button>` : ''}
          ${c.attachment_url ? `<a href="${c.attachment_url}" target="_blank" class="btn btn-sm btn-secondary btn-icon" title="Xem file hợp đồng">${ICONS.print}</a>` : ''}
        </td>
      </tr>`).join('');
  }

  async filterContracts() {
    const status = document.getElementById('conStatusFilter').value;
    const res = await this.api('GET', status?`/api/contracts?status=${status}`:'/api/contracts');
    document.getElementById('conTableBody').innerHTML = this._buildContractRows(res?.data||[], contractBadge);
  }

  async openContractModal(id=null) {
    document.getElementById('conModalTitle').textContent = id ? 'Sửa hợp đồng' : 'Thêm hợp đồng';
    document.getElementById('conId').value = '';
    document.getElementById('conCode').value = '';
    document.getElementById('conEmp').value = '';
    document.getElementById('conType').value = 'fixed_term';
    document.getElementById('conStart').value = '';
    document.getElementById('conEnd').value = '';
    document.getElementById('conSalary').value = '';
    document.getElementById('conAllowances').value = '';
    document.getElementById('conPayMethod').value = 'Chuyển khoản';
    document.getElementById('conPayDay').value = '5';
    document.getElementById('conSignedBy').value = '';
    document.getElementById('conSignedAt').value = '';
    document.getElementById('conAttachment').value = '';
    document.getElementById('conNote').value = '';
    if (id) {
      const res = await this.api('GET', `/api/contracts/${id}`);
      const con = res?.data;
      if (con) {
        document.getElementById('conId').value = con.id;
        document.getElementById('conCode').value = con.code || '';
        document.getElementById('conEmp').value = con.employee_id;
        document.getElementById('conType').value = con.contract_type || 'fixed_term';
        document.getElementById('conStart').value = con.start_date || '';
        document.getElementById('conEnd').value = con.end_date || '';
        document.getElementById('conSalary').value = con.salary_base || '';
        document.getElementById('conAllowances').value = con.allowances || 0;
        document.getElementById('conPayMethod').value = con.payment_method || 'Chuyển khoản';
        document.getElementById('conPayDay').value = con.payment_day || 5;
        document.getElementById('conSignedBy').value = con.signed_by || '';
        document.getElementById('conSignedAt').value = con.signed_at ? con.signed_at.split('T')[0] : '';
        document.getElementById('conAttachment').value = con.attachment_url || '';
        document.getElementById('conNote').value = con.note || '';
      }
    }
    document.getElementById('conModal').style.display = 'flex';
  }

  async saveContract() {
    const id = document.getElementById('conId').value;
    const code = document.getElementById('conCode').value.trim();
    if (!code) { this.showNotification('Vui lòng nhập số hợp đồng', 'error'); return; }
    const body = {
      code,
      employee_id: document.getElementById('conEmp').value,
      contract_type: document.getElementById('conType').value,
      start_date: document.getElementById('conStart').value,
      end_date: document.getElementById('conEnd').value || null,
      salary_base: document.getElementById('conSalary').value || null,
      allowances: parseFloat(document.getElementById('conAllowances').value) || 0,
      payment_method: document.getElementById('conPayMethod').value,
      payment_day: parseInt(document.getElementById('conPayDay').value) || 5,
      signed_by: document.getElementById('conSignedBy').value.trim() || null,
      signed_at: document.getElementById('conSignedAt').value || null,
      attachment_url: document.getElementById('conAttachment').value.trim() || null,
      note: document.getElementById('conNote').value.trim() || null,
    };
    if (!body.employee_id || !body.start_date) { this.showNotification('Vui lòng chọn nhân viên và ngày bắt đầu', 'error'); return; }
    if (!id && !body.salary_base) { this.showNotification('Vui lòng nhập lương cơ bản', 'error'); return; }
    if (id) delete body.code;
    const res = id ? await this.api('PUT', `/api/contracts/${id}`, body) : await this.api('POST', '/api/contracts', body);
    if (res?.success) { this.showNotification(id ? 'Cập nhật hợp đồng thành công' : 'Thêm hợp đồng thành công', 'success'); this.closeModal('conModal'); this.renderContracts(); }
    else this.showNotification(res?.message || 'Lỗi lưu dữ liệu', 'error');
  }

  openRenewModal(contractId, oldCode, currentType, currentSalary, currentAllowances) {
    document.getElementById('renewContractId').value = contractId;
    document.getElementById('renewOldCode').textContent = oldCode;
    document.getElementById('renewType').value = currentType || 'fixed_term';
    document.getElementById('renewSalary').value = currentSalary || '';
    document.getElementById('renewAllowances').value = currentAllowances || 0;
    document.getElementById('renewStart').value = '';
    document.getElementById('renewEnd').value = '';
    document.getElementById('renewError').style.display = 'none';
    this._toggleRenewEndDate();
    document.getElementById('renewModal').style.display = 'flex';
  }

  _toggleRenewEndDate() {
    const type = document.getElementById('renewType')?.value;
    const endGroup = document.getElementById('renewEndGroup');
    if (!endGroup) return;
    endGroup.style.display = type === 'indefinite' ? 'none' : '';
    endGroup.querySelector('input').required = type !== 'indefinite';
  }

  async saveRenew() {
    const id = document.getElementById('renewContractId').value;
    const start_date = document.getElementById('renewStart').value;
    const contract_type = document.getElementById('renewType').value;
    const end_date = document.getElementById('renewEnd').value || null;
    const salary = document.getElementById('renewSalary').value;
    const allowances = document.getElementById('renewAllowances').value;
    const errEl = document.getElementById('renewError');
    errEl.style.display = 'none';

    if (!start_date) { errEl.style.display = 'block'; errEl.textContent = 'Vui lòng chọn ngày bắt đầu'; return; }
    if (contract_type !== 'indefinite' && !end_date) { errEl.style.display = 'block'; errEl.textContent = 'Hợp đồng có thời hạn phải có ngày kết thúc'; return; }

    const body = { contract_type, start_date, end_date };
    if (salary) body.salary_base = parseFloat(salary);
    if (allowances !== '') body.allowances = parseFloat(allowances) || 0;

    const res = await this.api('POST', `/api/contracts/${id}/renew`, body);
    if (res?.success) {
      this.showNotification(`Gia hạn thành công — Hợp đồng mới: ${res.data.code}`, 'success');
      this.closeModal('renewModal');
      this.renderContracts();
    } else {
      errEl.style.display = 'block';
      errEl.textContent = res?.message || 'Lỗi gia hạn hợp đồng';
    }
  }

  // ── SALARY HISTORY ─────────────────────────────────────────────
  async openSalaryHistory(empId, empName, contractSalary) {
    this._shEmpId = empId;
    this._shContractSalary = contractSalary;
    document.getElementById('salaryHistoryName').textContent = empName;
    document.getElementById('shEmpId').value = empId;
    document.getElementById('shSalary').value = '';
    document.getElementById('shDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('shReason').value = '';
    await this._refreshSalaryHistoryList(empId, contractSalary);
    document.getElementById('salaryHistoryModal').style.display = 'flex';
  }

  async _refreshSalaryHistoryList(empId, contractSalary) {
    const res = await this.api('GET', `/api/salary-history/${empId}`);
    const rows = res?.data || [];
    const fmt = n => fmtMoney(n);
    const listEl = document.getElementById('salaryHistoryList');
    if (!listEl) return;
    // Hiển thị lương hợp đồng gốc + history
    const contractRow = `
      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--blue-light);border-radius:8px;margin-bottom:8px">
        <div style="flex:1">
          <div style="font-size:12px;color:var(--text-sub)">Lương hợp đồng gốc</div>
          <div style="font-weight:700;color:var(--blue);font-size:15px">${fmt(contractSalary)}</div>
        </div>
        <span class="badge badge-info">Gốc</span>
      </div>`;
    if (!rows.length) {
      listEl.innerHTML = contractRow + '<p style="color:var(--text-sub);font-size:13px;text-align:center;padding:8px 0">Chưa có điều chỉnh lương nào</p>';
      return;
    }
    listEl.innerHTML = contractRow + `<div class="table-wrap"><table class="data-table">
      <thead><tr><th>Ngày hiệu lực</th><th>Lương mới</th><th>Lý do</th><th>Người ghi</th><th></th></tr></thead>
      <tbody>
        ${rows.map((r, i) => `<tr>
          <td>${r.effective_date||''}</td>
          <td><strong style="color:var(--blue)">${fmt(r.salary_base)}</strong></td>
          <td style="color:var(--text-sub)">${r.reason||'—'}</td>
          <td style="color:var(--text-sub);font-size:12px">${r.created_by_name||''}</td>
          <td>${i===0?`<button class="btn btn-sm btn-danger btn-icon" title="Xóa" onclick="app.deleteSalaryHistory(${r.id})">${ICONS.trash}</button>`:''}</td>
        </tr>`).join('')}
      </tbody>
    </table></div>`;
  }

  async saveSalaryHistory() {
    const empId = document.getElementById('shEmpId').value;
    const salary = parseFloat(document.getElementById('shSalary').value);
    const date = document.getElementById('shDate').value;
    const reason = document.getElementById('shReason').value.trim();
    if (!salary || !date) { this.showNotification('Vui lòng nhập lương và ngày hiệu lực', 'error'); return; }
    const res = await this.api('POST', '/api/salary-history', { employee_id: empId, effective_date: date, salary_base: salary, reason });
    if (res?.success) {
      this.showNotification('Đã ghi nhận điều chỉnh lương', 'success');
      document.getElementById('shSalary').value = '';
      document.getElementById('shReason').value = '';
      await this._refreshSalaryHistoryList(empId, this._shContractSalary);
    } else {
      this.showNotification(res?.message || 'Lỗi lưu dữ liệu', 'error');
    }
  }

  async deleteSalaryHistory(id) {
    if (!confirm('Xóa bản ghi lương này?')) return;
    const res = await this.api('DELETE', `/api/salary-history/${id}`);
    if (res?.success) {
      this.showNotification('Đã xóa bản ghi', 'success');
      await this._refreshSalaryHistoryList(this._shEmpId, this._shContractSalary);
    } else {
      this.showNotification(res?.message || 'Lỗi xóa', 'error');
    }
  }

  // ── PAYROLL ────────────────────────────────────────────────────
  async renderPayroll() {
    const c = document.getElementById('main-content');
    const isAdmin = this.user?.role==='admin';
    const now = new Date(); const month = now.getMonth()+1; const year = now.getFullYear();
    const [payRes, empRes] = await Promise.all([
      this.api('GET', isAdmin?`/api/payroll?month=${month}&year=${year}`:`/api/payroll/my?month=${month}&year=${year}`),
      isAdmin?this.api('GET','/api/employees'):Promise.resolve(null),
    ]);
    const records = payRes?.data||[];
    const employees = empRes?.data||[];
    const empOptions = employees.map(e=>`<option value="${e.id}">${e.full_name} (${e.code})</option>`).join('');
    const fmt = n => fmtMoney(n, '');
    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div class="filter-bar">
            <input type="month" id="payMonth" value="${year}-${String(month).padStart(2,'0')}" class="search-input">
            <button class="btn btn-secondary" onclick="app.filterPayroll()">${ICONS.filter} Lọc</button>
          </div>
          ${isAdmin?`
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary" onclick="app.autoGeneratePayroll()" title="Tạo bảng lương tự động cho nhân viên có hợp đồng còn hiệu lực chưa có bảng lương tháng này">${ICONS.plus} Tạo tự động</button>
            <button class="btn btn-primary" onclick="app.openPayrollModal()">${ICONS.plus} Nhập lương</button>
          </div>`:''}
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>
              ${isAdmin?'<th>Nhân viên</th>':''}
              <th>Tháng/Năm</th><th>Lương cơ bản</th><th>Phụ cấp</th><th>Khấu trừ</th><th>Thực nhận</th><th>Thao tác</th>
            </tr></thead>
            <tbody id="payTableBody">${this._buildPayrollRows(records, isAdmin, fmt)}</tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="payModal" style="display:none">
        <div class="modal" style="max-width:480px">
          <div class="modal-header">
            <h3 id="payModalTitle">Nhập bảng lương</h3>
            <button class="modal-close" onclick="app.closeModal('payModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="payId">
            <div class="form-group"><label>Nhân viên *</label>
              <select id="payEmp"><option value="">-- Chọn nhân viên --</option>${empOptions}</select>
            </div>
            <div class="form-group"><label>Tháng/Năm *</label><input type="month" id="payPeriod" value="${year}-${String(month).padStart(2,'0')}"></div>
            <div class="form-row">
              <div class="form-group"><label>Lương cơ bản</label>
                <input type="number" id="payBase" placeholder="0" min="0" list="payBaseSuggestions">
                <datalist id="payBaseSuggestions">
                  <option value="3000000">
                  <option value="5000000">
                  <option value="7000000">
                  <option value="8000000">
                  <option value="10000000">
                  <option value="12000000">
                  <option value="15000000">
                  <option value="18000000">
                  <option value="20000000">
                  <option value="25000000">
                  <option value="30000000">
                </datalist>
              </div>
              <div class="form-group"><label>Phụ cấp</label>
                <input type="number" id="payAllow" placeholder="0" min="0" list="payAllowSuggestions">
                <datalist id="payAllowSuggestions">
                  <option value="0">
                  <option value="200000">
                  <option value="500000">
                  <option value="1000000">
                  <option value="1500000">
                  <option value="2000000">
                  <option value="3000000">
                </datalist>
              </div>
            </div>
            <div class="form-group"><label>Khấu trừ</label>
              <input type="number" id="payDeduct" placeholder="0" min="0" list="payDeductSuggestions">
              <datalist id="payDeductSuggestions">
                <option value="0">
                <option value="100000">
                <option value="200000">
                <option value="500000">
                <option value="1000000">
              </datalist>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('payEmp').disabled=false;document.getElementById('payPeriod').disabled=false;app.closeModal('payModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.savePayroll()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>
      <div class="modal-overlay" id="payslipModal" style="display:none">
        <div class="modal" style="max-width:480px">
          <div class="modal-header">
            <h3>Phiếu lương</h3>
            <button class="modal-close" onclick="app.closeModal('payslipModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body" id="payslipContent"></div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('payslipModal')">Đóng</button>
            <button class="btn btn-primary" onclick="window.print()">${ICONS.print} In phiếu lương</button>
          </div>
        </div>
      </div>`;
  }

  _buildPayrollRows(records, isAdmin, fmt) {
    if (!records.length) return `<tr><td colspan="${isAdmin?7:6}" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>`;
    return records.map(r=>`
      <tr>
        ${isAdmin?`<td>${r.full_name||''}</td>`:''}
        <td>${r.month}/${r.year}</td>
        <td>${fmt(r.salary_base)}</td>
        <td>${fmt(r.allowances)}</td>
        <td>${fmt(r.deductions)}</td>
        <td><strong style="color:var(--blue)">${fmt(r.net_salary)}</strong></td>
        <td>
          <button class="btn btn-sm btn-secondary btn-icon" title="Xem phiếu lương" onclick="app.showPayslip(${JSON.stringify(r).replace(/"/g,'&quot;')})">${ICONS.print}</button>
          ${isAdmin?`<button class="btn btn-sm btn-secondary btn-icon" title="Sửa" onclick="app.openPayrollModal(${JSON.stringify(r).replace(/"/g,'&quot;')})">${ICONS.edit}</button>`:''}
        </td>
      </tr>`).join('');
  }

  async filterPayroll() {
    const isAdmin = this.user?.role==='admin';
    const monthVal = document.getElementById('payMonth').value;
    let url = isAdmin?'/api/payroll?':'/api/payroll/my?';
    if (monthVal) { const [y,m]=monthVal.split('-'); url+=`month=${m}&year=${y}`; }
    const res = await this.api('GET',url);
    const fmt = n => fmtMoney(n, '');
    document.getElementById('payTableBody').innerHTML = this._buildPayrollRows(res?.data||[], isAdmin, fmt);
  }

  openPayrollModal(record = null) {
    const isEdit = record && record.id;
    document.getElementById('payModalTitle').textContent = isEdit ? 'Sửa bảng lương' : 'Nhập bảng lương';
    document.getElementById('payId').value = isEdit ? record.id : '';
    document.getElementById('payEmp').value = isEdit ? record.employee_id : '';
    // Lưu employee_id vào data attribute để dùng khi select bị disabled
    document.getElementById('payEmp').dataset.empId = isEdit ? record.employee_id : '';
    document.getElementById('payBase').value = isEdit ? (record.salary_base || '') : '';
    document.getElementById('payAllow').value = isEdit ? (record.allowances || 0) : '';
    document.getElementById('payDeduct').value = isEdit ? (record.deductions || 0) : '';
    // Khoá nhân viên và tháng khi edit
    document.getElementById('payEmp').disabled = !!isEdit;
    if (isEdit) {
      const y = record.year, m = String(record.month).padStart(2,'0');
      document.getElementById('payPeriod').value = `${y}-${m}`;
      document.getElementById('payPeriod').disabled = true;
    } else {
      const now = new Date();
      document.getElementById('payPeriod').value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
      document.getElementById('payPeriod').disabled = false;
    }
    document.getElementById('payModal').style.display = 'flex';
    this._setupAutocomplete('payBase',   'payBaseSuggestions');
    this._setupAutocomplete('payAllow',  'payAllowSuggestions');
    this._setupAutocomplete('payDeduct', 'payDeductSuggestions');
    // Auto-fill lương từ history chỉ khi thêm mới
    if (!isEdit) {
      const payEmpSel = document.getElementById('payEmp');
      payEmpSel.onchange = async () => {
        const empId = payEmpSel.value;
        if (!empId) { document.getElementById('payBase').value = ''; return; }
        const res = await this.api('GET', `/api/salary-history/${empId}/current`);
        if (res?.data?.salary_base) {
          document.getElementById('payBase').value = res.data.salary_base;
          const src = res.source === 'history' ? 'lịch sử lương' : 'hợp đồng';
          this.showNotification(`Đã tự động điền lương từ ${src}: ${fmtMoney(res.data.salary_base)}`, 'info');
        } else {
          document.getElementById('payBase').value = '';
        }
      };
    } else {
      document.getElementById('payEmp').onchange = null;
    }
  }

  async autoGeneratePayroll() {
    const monthVal = document.getElementById('payMonth')?.value;
    const [year, month] = (monthVal || `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}`).split('-');
    const label = `${parseInt(month)}/${year}`;
    if (!confirm(`Tạo/cập nhật tự động bảng lương tháng ${label} từ hợp đồng hiện hành? Bảng lương đã có sẽ được cập nhật lương cơ bản và phụ cấp, giữ nguyên khấu trừ.`)) return;
    const res = await this.api('POST', '/api/payroll/auto-generate', { month: parseInt(month), year: parseInt(year) });
    if (res?.success) {
      this.showNotification(res.message, 'success');
      this.filterPayroll();
    } else {
      this.showNotification(res?.message || 'Lỗi tạo tự động', 'error');
    }
  }

  async savePayroll() {
    const monthVal = document.getElementById('payPeriod').value;
    const [year,month] = (monthVal||'').split('-');
    // Lấy employee_id từ data attribute khi select bị disabled
    const payEmpEl = document.getElementById('payEmp');
    const employeeId = payEmpEl.disabled
      ? (payEmpEl.dataset.empId || payEmpEl.value)
      : payEmpEl.value;
    const body = {
      employee_id: employeeId,
      month: parseInt(month), year: parseInt(year),
      salary_base: parseFloat(document.getElementById('payBase').value)||0,
      allowances: parseFloat(document.getElementById('payAllow').value)||0,
      deductions: parseFloat(document.getElementById('payDeduct').value)||0,
    };
    if (!body.employee_id||!month||!year) { this.showNotification('Vui lòng chọn nhân viên và tháng/năm','error'); return; }
    // Kiểm tra lương không thấp hơn lương hợp đồng
    const contractRes = await this.api('GET', `/api/contracts/active-by-employee/${body.employee_id}`);
    const contractSalary = contractRes?.data?.salary_base;
    if (contractSalary && body.salary_base < contractSalary) {
      const fmt = n => fmtMoney(n);
      this.showNotification(`Lương cơ bản (${fmt(body.salary_base)}) không được thấp hơn lương hợp đồng (${fmt(contractSalary)})`, 'error');
      return;
    }
    const res = await this.api('POST','/api/payroll',body);
    if (res?.success) {
      this.showNotification(payId ? 'Cập nhật bảng lương thành công' : 'Lưu bảng lương thành công','success');
      // Reset disabled state
      document.getElementById('payEmp').disabled = false;
      document.getElementById('payPeriod').disabled = false;
      this.closeModal('payModal');
      this.renderPayroll();
    } else {
      this.showNotification(res?.message||'Lỗi lưu dữ liệu','error');
    }
  }

  showPayslip(r) {
    const fmt = n => fmtMoney(n, '0 đ');
    document.getElementById('payslipContent').innerHTML = `
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:18px;font-weight:700;color:var(--text)">PHIẾU LƯƠNG</div>
        <div style="font-size:13px;color:var(--text-sub);margin-top:4px">Tháng ${r.month}/${r.year}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="color:var(--text-sub)">Nhân viên</span><span style="font-weight:600">${r.full_name||''}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="color:var(--text-sub)">Lương cơ bản</span><span>${fmt(r.salary_base)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="color:var(--text-sub)">Phụ cấp</span><span style="color:var(--green)">+${fmt(r.allowances)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="color:var(--text-sub)">Khấu trừ</span><span style="color:var(--red)">-${fmt(r.deductions)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:14px 0;background:var(--blue-light);border-radius:8px;padding:12px 14px;margin-top:4px">
          <span style="font-weight:700;font-size:15px">Thực nhận</span>
          <span style="font-weight:700;font-size:15px;color:var(--blue)">${fmt(r.net_salary)}</span>
        </div>
      </div>`;
    document.getElementById('payslipModal').style.display='flex';
  }

  // ── REPORTS ────────────────────────────────────────────────────
  async renderReports() {
    const c = document.getElementById('main-content');
    const now = new Date(); const month = now.getMonth()+1; const year = now.getFullYear();
    const pad = n => String(n).padStart(2,'0');
    const [attRes, payRes, expRes] = await Promise.all([
      this.api('GET',`/api/reports/attendance?startDate=${year}-${pad(month)}-01&endDate=${year}-${pad(month)}-31`),
      this.api('GET',`/api/reports/payroll-summary?month=${month}&year=${year}`),
      this.api('GET','/api/reports/expiring-contracts'),
    ]);
    const attData = attRes?.data||[];
    const payData = payRes?.data||{};
    const expData = expRes?.data||[];
    const fmt = n => fmtMoney(n, '0 đ');

    c.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px">
        <div class="card">
          <div class="section-header">
            <span class="section-title">Báo cáo chấm công</span>
            <button class="btn btn-sm btn-secondary no-print" onclick="app._exportAttCSV()">${ICONS.print} Xuất CSV</button>
          </div>
          <div class="filter-bar" style="margin-bottom:12px">
            <input type="date" id="rptStart" value="${year}-${pad(month)}-01" class="search-input">
            <input type="date" id="rptEnd" value="${year}-${pad(month)}-31" class="search-input">
            <button class="btn btn-secondary" onclick="app.filterAttReport()">${ICONS.filter} Lọc</button>
          </div>
          <div class="table-wrap" style="max-height:280px;overflow-y:auto">
            <table class="data-table" id="rptAttTable">
              <thead><tr><th>Nhân viên</th><th>Ngày</th><th>Vào</th><th>Ra</th><th>Giờ</th><th>Trạng thái</th></tr></thead>
              <tbody id="rptAttBody">${attData.map(r=>`<tr>
                <td>${r.full_name||''}</td><td>${r.work_date||''}</td>
                <td>${r.check_in||'—'}</td><td>${r.check_out||'—'}</td>
                <td>${r.work_hours!=null?r.work_hours+'h':'—'}</td>
                <td>${attBadge(r.status)}</td>
              </tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--text-sub);padding:16px">Không có dữ liệu</td></tr>'}</tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="section-header">
            <span class="section-title">Tổng quỹ lương</span>
            <button class="btn btn-sm btn-secondary no-print" onclick="app._exportPayCSV()">${ICONS.print} Xuất CSV</button>
          </div>
          <div class="filter-bar" style="margin-bottom:14px">
            <input type="month" id="rptPayMonth" value="${year}-${pad(month)}" class="search-input">
            <button class="btn btn-secondary" onclick="app.filterPayReport()">${ICONS.filter} Lọc</button>
          </div>
          <div id="rptPaySummary">
            <div class="stat-card blue" style="margin-bottom:12px">
              <div class="stat-icon-wrap blue">${ICONS.money}</div>
              <div class="stat-info">
                <div class="stat-value" style="font-size:20px">${fmt(payData.total_net_salary)}</div>
                <div class="stat-label">Tổng lương thực nhận tháng ${month}/${year}</div>
              </div>
            </div>
            <p style="color:var(--text-sub);font-size:13px;margin-bottom:12px">Số nhân viên: <strong>${payData.total_employees_paid||0}</strong></p>
            <div class="table-wrap" style="max-height:200px;overflow-y:auto">
              <table class="data-table" id="rptPayTable">
                <thead><tr><th>Nhân viên</th><th>Lương cơ bản</th><th>Phụ cấp</th><th>Khấu trừ</th><th>Thực nhận</th></tr></thead>
                <tbody id="rptPayBody">${(payData.records||[]).map(r=>`<tr>
                  <td>${r.full_name||''}</td>
                  <td>${fmt(r.salary_base)}</td><td style="color:var(--green)">+${fmt(r.allowances)}</td>
                  <td style="color:var(--red)">-${fmt(r.deductions)}</td>
                  <td><strong style="color:var(--blue)">${fmt(r.net_salary)}</strong></td>
                </tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--text-sub);padding:12px">Không có dữ liệu</td></tr>'}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:12px;display:flex;align-items:center;gap:6px">
          <span style="color:var(--orange)">${ICONS.warning}</span> Hợp đồng sắp hết hạn (trong 30 ngày)
          <span class="badge badge-warning" style="margin-left:4px">${expData.length}</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Nhân viên</th><th>Loại HĐ</th><th>Ngày bắt đầu</th><th>Ngày kết thúc</th><th>Còn lại</th></tr></thead>
            <tbody>
              ${expData.map(con=>{
                const daysLeft = Math.ceil((new Date(con.end_date)-new Date())/86400000);
                return `<tr>
                  <td><strong>${con.full_name||''}</strong><br><span style="font-size:11px;color:var(--text-sub)">${con.employee_code||''}</span></td>
                  <td>${CONTRACT_TYPE_LABELS[con.contract_type]||con.contract_type||''}</td>
                  <td>${con.start_date||''}</td><td>${con.end_date||''}</td>
                  <td><span class="badge ${daysLeft<=7?'badge-danger':'badge-warning'}">${daysLeft} ngày</span></td>
                </tr>`;
              }).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--text-sub);padding:16px">Không có hợp đồng sắp hết hạn</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  async filterAttReport() {
    const start = document.getElementById('rptStart').value;
    const end   = document.getElementById('rptEnd').value;
    const res = await this.api('GET',`/api/reports/attendance?startDate=${start}&endDate=${end}`);
    document.getElementById('rptAttBody').innerHTML = (res?.data||[]).map(r=>`<tr>
      <td>${r.full_name||''}</td><td>${r.work_date||''}</td>
      <td>${r.check_in||'—'}</td><td>${r.check_out||'—'}</td>
      <td>${r.work_hours!=null?r.work_hours+'h':'—'}</td>
      <td>${attBadge(r.status)}</td>
    </tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--text-sub);padding:16px">Không có dữ liệu</td></tr>';
  }

  async filterPayReport() {
    const monthVal = document.getElementById('rptPayMonth').value;
    const [y,m] = (monthVal||'').split('-');
    const res = await this.api('GET',`/api/reports/payroll-summary?month=${m}&year=${y}`);
    const d = res?.data||{};
    const fmt = n => fmtMoney(n, '0 đ');
    document.getElementById('rptPaySummary').innerHTML = `
      <div class="stat-card blue" style="margin-bottom:12px">
        <div class="stat-icon-wrap blue">${ICONS.money}</div>
        <div class="stat-info">
          <div class="stat-value" style="font-size:20px">${fmt(d.total_net_salary)}</div>
          <div class="stat-label">Tổng lương thực nhận tháng ${m}/${y}</div>
        </div>
      </div>
      <p style="color:var(--text-sub);font-size:13px;margin-bottom:12px">Số nhân viên: <strong>${d.total_employees_paid||0}</strong></p>
      <div class="table-wrap" style="max-height:200px;overflow-y:auto">
        <table class="data-table" id="rptPayTable">
          <thead><tr><th>Nhân viên</th><th>Lương cơ bản</th><th>Phụ cấp</th><th>Khấu trừ</th><th>Thực nhận</th></tr></thead>
          <tbody id="rptPayBody">${(d.records||[]).map(r=>`<tr>
            <td>${r.full_name||''}</td>
            <td>${fmt(r.salary_base)}</td><td style="color:var(--green)">+${fmt(r.allowances)}</td>
            <td style="color:var(--red)">-${fmt(r.deductions)}</td>
            <td><strong style="color:var(--blue)">${fmt(r.net_salary)}</strong></td>
          </tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--text-sub);padding:12px">Không có dữ liệu</td></tr>'}</tbody>
        </table>
      </div>`;
  }

  _exportAttCSV() {
    const rows = document.querySelectorAll('#rptAttTable tbody tr');
    const lines = ['Nhân viên,Ngày,Giờ vào,Giờ ra,Số giờ,Trạng thái'];
    rows.forEach(r => {
      const cells = r.querySelectorAll('td');
      if (cells.length < 5) return;
      lines.push([...cells].map((td,i) => {
        const txt = td.textContent.trim().replace(/,/g,' ');
        return txt;
      }).join(','));
    });
    this._downloadCSV(lines.join('\n'), `chamcong_${new Date().toISOString().slice(0,10)}.csv`);
  }

  _exportPayCSV() {
    const rows = document.querySelectorAll('#rptPayTable tbody tr');
    const lines = ['Nhân viên,Lương cơ bản,Phụ cấp,Khấu trừ,Thực nhận'];
    rows.forEach(r => {
      const cells = r.querySelectorAll('td');
      if (cells.length < 5) return;
      lines.push([...cells].map(td => td.textContent.trim().replace(/,/g,' ')).join(','));
    });
    this._downloadCSV(lines.join('\n'), `luong_${new Date().toISOString().slice(0,10)}.csv`);
  }

  _downloadCSV(content, filename) {
    const bom = '\uFEFF'; // UTF-8 BOM cho Excel
    const blob = new Blob([bom + content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  // ── USERS ──────────────────────────────────────────────────────
  async renderUsers() {
    const c = document.getElementById('main-content');
    const res = await this.api('GET','/api/users');
    const users = res?.data||[];
    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <span class="section-title">Danh sách tài khoản</span>
          <span style="font-size:12px;color:var(--text-sub)">Tài khoản được tạo tự động khi thêm nhân viên</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tên đăng nhập</th><th>Nhân viên liên kết</th><th>Vai trò</th><th>Ngày tạo</th><th>Thao tác</th></tr></thead>
            <tbody id="userTableBody">${this._buildUserRows(users)}</tbody>
          </table>
        </div>
      </div>

      <!-- Modal sửa vai trò -->
      <div class="modal-overlay" id="userModal" style="display:none">
        <div class="modal" style="max-width:420px">
          <div class="modal-header">
            <h3 id="userModalTitle">Sửa tài khoản</h3>
            <button class="modal-close" onclick="app.closeModal('userModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="userId">
            <div class="form-group"><label>Tên đăng nhập</label><input type="text" id="userUsername" disabled></div>
            <div class="form-group" id="usernameEditGroup" style="display:none">
              <label>Tên đăng nhập mới</label>
              <input type="text" id="userNewUsername" placeholder="Nhập tên đăng nhập mới" autocomplete="off">
            </div>
            <div class="form-group"><label>Vai trò</label>
              <select id="userRole">
                <option value="user">Nhân viên</option>
                <option value="admin">Quản trị viên</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('userModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.saveUser()">${ICONS.save} Lưu</button>
          </div>
        </div>
      </div>

      <!-- Modal đổi mật khẩu (admin bypass) -->
      <div class="modal-overlay" id="adminResetPwModal" style="display:none">
        <div class="modal" style="max-width:380px">
          <div class="modal-header">
            <h3>Đặt lại mật khẩu</h3>
            <button class="modal-close" onclick="app.closeModal('adminResetPwModal')">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="resetPwUserId">
            <div class="form-group">
              <label>Tài khoản</label>
              <input type="text" id="resetPwUsername" disabled>
            </div>
            <div class="form-group">
              <label>Mật khẩu mới</label>
              <input type="password" id="resetPwNewPassword" placeholder="Nhập mật khẩu mới">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="app.closeModal('adminResetPwModal')">Hủy</button>
            <button class="btn btn-primary" onclick="app.adminResetPassword()">${ICONS.key} Đặt lại</button>
          </div>
        </div>
      </div>`;
  }

  _buildUserRows(users) {
    if (!users.length) return '<tr><td colspan="5" style="text-align:center;color:var(--text-sub);padding:24px">Không có dữ liệu</td></tr>';
    return users.map(u=>`
      <tr>
        <td><strong>${u.username}</strong></td>
        <td>${u.employee_name?`${u.employee_name} (${u.employee_code||''})` : '<span style="color:var(--text-sub)">—</span>'}</td>
        <td><span class="badge ${u.role==='admin'?'badge-info':'badge-secondary'}">${u.role==='admin'?'Quản trị viên':'Nhân viên'}</span></td>
        <td style="color:var(--text-sub)">${u.created_at?u.created_at.split('T')[0]:''}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="app.openUserModal(${u.id},'${u.username}','${u.role}')">${ICONS.edit} Sửa</button>
          ${u.role!=='admin'?`<button class="btn btn-sm btn-secondary" onclick="app.openPermModal(${u.id},'${u.username}')" title="Phân quyền">${ICONS.key} Quyền</button>`:''}
          <button class="btn btn-sm btn-secondary btn-icon" onclick="app.openAdminResetPw(${u.id},'${u.username}')" title="Đổi mật khẩu">${ICONS.key}</button>
          ${u.username!=='admin'?`<button class="btn btn-sm btn-danger btn-icon" title="Xóa" onclick="app.deleteUser(${u.id},'${u.username}')">${ICONS.trash}</button>`:''}
        </td>
      </tr>`).join('');
  }

  openUserModal(id=null,username='',role='user') {
    document.getElementById('userId').value=id||'';
    document.getElementById('userUsername').value=username;
    document.getElementById('userRole').value=role;
    document.getElementById('userNewUsername').value='';
    // Chỉ hiện ô đổi username khi admin đang sửa chính mình
    const isSelf = this.user && String(this.user.userId) === String(id);
    document.getElementById('usernameEditGroup').style.display = isSelf ? '' : 'none';
    document.getElementById('userModal').style.display='flex';
  }

  async saveUser() {
    const id = document.getElementById('userId').value;
    const body = { role: document.getElementById('userRole').value };
    const newUsername = document.getElementById('userNewUsername').value.trim();
    if (newUsername) body.username = newUsername;
    const res = await this.api('PUT',`/api/users/${id}`,body);
    if (res?.success) {
      if (newUsername && this.user && String(this.user.userId) === String(id)) {
        this.user.username = newUsername;
        localStorage.setItem('hrms_user', JSON.stringify(this.user));
        this.showNotification('Đã đổi tên đăng nhập. Vui lòng đăng nhập lại.', 'success');
        setTimeout(() => this.logout(), 1500);
        return;
      }
      if (res.roleChanged) {
        this.showNotification('Đã thay đổi quyền. Người dùng sẽ bị đăng xuất tự động.', 'info');
      } else {
        this.showNotification('Cập nhật tài khoản thành công', 'success');
      }
      this.closeModal('userModal');
      this.renderUsers();
    }
    else this.showNotification(res?.message||'Lỗi lưu dữ liệu','error');
  }

  openAdminResetPw(id, username) {
    document.getElementById('resetPwUserId').value = id;
    document.getElementById('resetPwUsername').value = username;
    document.getElementById('resetPwNewPassword').value = '';
    document.getElementById('adminResetPwModal').style.display = 'flex';
  }

  async adminResetPassword() {
    const id = document.getElementById('resetPwUserId').value;
    const newPassword = document.getElementById('resetPwNewPassword').value;
    if (!newPassword) { this.showNotification('Vui lòng nhập mật khẩu mới', 'error'); return; }
    const res = await this.api('POST', `/api/users/${id}/reset-password`, { newPassword });
    if (res?.success) {
      this.showNotification('Đặt lại mật khẩu thành công', 'success');
      this.closeModal('adminResetPwModal');
    } else {
      this.showNotification(res?.message || 'Lỗi đặt lại mật khẩu', 'error');
    }
  }

  async deleteUser(id,username) {
    if (!confirm(`Xóa tài khoản "${username}"?`)) return;
    const res = await this.api('DELETE',`/api/users/${id}`);
    if (res?.success) { this.showNotification('Đã xóa tài khoản','success'); this.renderUsers(); }
    else this.showNotification(res?.message||'Lỗi xóa','error');
  }

  async openPermModal(userId, username) {
    const res = await this.api('GET', '/api/users');
    const user = (res?.data || []).find(u => u.id === userId);
    let currentPerms = [];
    try { currentPerms = JSON.parse(user?.permissions || '[]'); } catch {}

    const ALL_PERMS = [
      { key: 'employees.view',        label: 'Xem danh sách nhân viên (phòng mình)' },
      { key: 'employees.manage',      label: 'Thêm / sửa / xóa nhân viên' },
      { key: 'departments.view',      label: 'Xem phòng ban & chức vụ' },
      { key: 'departments.manage',    label: 'Thêm / sửa / xóa phòng ban' },
      { key: 'attendance.view',       label: 'Xem chấm công (phòng mình)' },
      { key: 'attendance.manage',     label: 'Sửa chấm công' },
      { key: 'leaves.view',           label: 'Xem nghỉ phép (phòng mình)' },
      { key: 'leaves.approve',        label: 'Duyệt / từ chối nghỉ phép' },
      { key: 'payroll.view',          label: 'Xem bảng lương (phòng mình)' },
      { key: 'payroll.manage',        label: 'Nhập / sửa bảng lương' },
      { key: 'reports.view',          label: 'Xem báo cáo & thống kê' },
      { key: 'announcements.manage',  label: 'Đăng / sửa / xóa bảng tin' },
    ];

    if (!document.getElementById('permModal')) {
      const el = document.createElement('div');
      el.innerHTML = `
        <div class="modal-overlay" id="permModal" style="display:none">
          <div class="modal" style="max-width:480px">
            <div class="modal-header">
              <h3>Phân quyền — <span id="permUsername"></span></h3>
              <button class="modal-close" onclick="app.closeModal('permModal')">${ICONS.x}</button>
            </div>
            <div class="modal-body" style="overflow-y:auto">
              <input type="hidden" id="permUserId">
              <p style="font-size:12.5px;color:var(--text-sub);margin-bottom:14px">Các quyền bổ sung ngoài quyền cơ bản của nhân viên. Scope mặc định là phòng ban của người dùng.</p>
              <div id="permList"></div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="app.closeModal('permModal')">Hủy</button>
              <button class="btn btn-primary" onclick="app.savePermissions()">${ICONS.save} Lưu quyền</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(el.firstElementChild);
    }

    document.getElementById('permUsername').textContent = username;
    document.getElementById('permUserId').value = userId;
    document.getElementById('permList').innerHTML = ALL_PERMS.map(p => `
      <label style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer;transition:background .1s;margin-bottom:4px;border:1px solid var(--border)">
        <input type="checkbox" data-perm="${p.key}" ${currentPerms.includes(p.key) ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer">
        <span style="font-size:13.5px;color:var(--text)">${p.label}</span>
      </label>`).join('');
    document.getElementById('permModal').style.display = 'flex';
  }

  async savePermissions() {
    const userId = document.getElementById('permUserId').value;
    const checked = [...document.querySelectorAll('#permList input[data-perm]:checked')].map(el => el.dataset.perm);
    const res = await this.api('PUT', `/api/users/${userId}/permissions`, { permissions: checked });
    if (res?.success) {
      this.showNotification('Đã cập nhật quyền', 'success');
      this.closeModal('permModal');
      this.renderUsers();
    } else this.showNotification(res?.message || 'Lỗi lưu quyền', 'error');
  }

  // ── ANNOUNCEMENTS ──────────────────────────────────────────────
  async renderAnnouncements() {
    const c = document.getElementById('main-content');
    const isAdmin = this.user?.role === 'admin';
    const [res, deptRes] = await Promise.all([
      this.api('GET', '/api/announcements'),
      isAdmin ? this.api('GET', '/api/departments') : Promise.resolve(null),
    ]);
    const items = res?.data || [];
    const depts = deptRes?.data || [];

    const PRIORITY = {
      urgent:    ['badge-danger',  'Khẩn'],
      important: ['badge-warning', 'Quan trọng'],
      normal:    ['badge-info',    'Thông thường'],
    };
    const CATEGORY = {
      general: 'Thông báo chung',
      policy:  'Chính sách',
      event:   'Sự kiện',
      urgent:  'Khẩn cấp',
    };

    const cats = ['all', 'general', 'policy', 'event', 'urgent'];
    const activeFilter = this._announceFilter || 'all';
    const filtered = activeFilter === 'all' ? items : items.filter(a => a.category === activeFilter);
    const unread = items.filter(a => !a.is_read).length;

    c.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <span class="section-title">Bảng tin nội bộ</span>
            ${unread > 0 ? `<span class="badge badge-danger">${unread} chưa đọc</span>` : ''}
          </div>
          ${isAdmin ? `<button class="btn btn-primary" onclick="app.openAnnounceModal()">${ICONS.plus} Đăng bảng tin</button>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
          ${cats.map(cat => `
            <button class="btn btn-sm ${activeFilter === cat ? 'btn-primary' : 'btn-secondary'}"
              onclick="app._announceFilter='${cat}';app.renderAnnouncements()">
              ${cat === 'all' ? `Tất cả (${items.length})` : CATEGORY[cat]}
            </button>`).join('')}
        </div>
        <div id="announceList">
          ${filtered.length ? filtered.map(a => this._buildAnnounceCard(a, isAdmin, PRIORITY, CATEGORY)).join('')
            : '<p style="color:var(--text-sub);text-align:center;padding:32px">Không có bảng tin nào.</p>'}
        </div>
      </div>`;

    this._ensureAnnounceModals(isAdmin, depts);
  }

  _ensureAnnounceModals(isAdmin, depts = []) {
    const deptOptions = depts.map(d => `<option value="${d.id}">${d.name}</option>`).join('');

    if (!document.getElementById('announceDetailModal')) {
      const el = document.createElement('div');
      el.innerHTML = `
        <div class="modal-overlay" id="announceDetailModal" style="display:none">
          <div class="modal" style="max-width:620px">
            <div class="modal-header">
              <div id="announceDetailBadges" style="display:flex;gap:6px;align-items:center"></div>
              <button class="modal-close" onclick="app.closeModal('announceDetailModal')">${ICONS.x}</button>
            </div>
            <div class="modal-body" style="overflow-y:auto">
              <h2 id="announceDetailTitle" style="font-size:17px;font-weight:700;color:var(--text);margin-bottom:12px"></h2>
              <div id="announceDetailMeta" style="font-size:12px;color:var(--text-sub);margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border)"></div>
              <div id="announceDetailContent" style="font-size:14px;line-height:1.8;color:var(--text);white-space:pre-wrap"></div>
            </div>
            <div class="modal-footer" id="announceDetailFooter"></div>
          </div>
        </div>`;
      document.body.appendChild(el.firstElementChild);
    }

    if (!document.getElementById('announceReadersModal')) {
      const el = document.createElement('div');
      el.innerHTML = `
        <div class="modal-overlay" id="announceReadersModal" style="display:none">
          <div class="modal" style="max-width:420px">
            <div class="modal-header">
              <h3>Người đã đọc</h3>
              <button class="modal-close" onclick="app.closeModal('announceReadersModal')">${ICONS.x}</button>
            </div>
            <div class="modal-body" style="overflow-y:auto;max-height:360px" id="announceReadersList"></div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="app.closeModal('announceReadersModal')">Đóng</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(el.firstElementChild);
    }

    if (isAdmin) {
      if (!document.getElementById('announceModal')) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="modal-overlay" id="announceModal" style="display:none">
            <div class="modal" style="max-width:600px">
              <div class="modal-header">
                <h3 id="announceModalTitle">Đăng bảng tin</h3>
                <button class="modal-close" onclick="app.closeModal('announceModal')">${ICONS.x}</button>
              </div>
              <div class="modal-body" style="overflow-y:auto">
                <input type="hidden" id="announceId">
                <div class="form-group"><label>Tiêu đề *</label>
                  <input type="text" id="announceTitle" placeholder="Tiêu đề thông báo">
                </div>
                <div class="form-row">
                  <div class="form-group"><label>Danh mục</label>
                    <select id="announceCategory">
                      <option value="general">Thông báo chung</option>
                      <option value="policy">Chính sách</option>
                      <option value="event">Sự kiện</option>
                      <option value="urgent">Khẩn cấp</option>
                    </select>
                  </div>
                  <div class="form-group"><label>Mức độ</label>
                    <select id="announcePriority">
                      <option value="normal">Thông thường</option>
                      <option value="important">Quan trọng</option>
                      <option value="urgent">Khẩn</option>
                    </select>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group"><label>Gửi đến</label>
                    <select id="announceTargetDept">
                      <option value="">Toàn công ty</option>
                      ${deptOptions}
                    </select>
                  </div>
                  <div class="form-group"><label>Hết hạn</label>
                    <input type="date" id="announceExpires">
                  </div>
                </div>
                <div class="form-group" style="display:flex;align-items:center;gap:8px">
                  <input type="checkbox" id="announcePinned" style="width:16px;height:16px">
                  <label for="announcePinned" style="margin:0;cursor:pointer;font-weight:600">📌 Ghim bảng tin này lên đầu</label>
                </div>
                <div class="form-group"><label>Nội dung *</label>
                  <textarea id="announceContent" rows="7" placeholder="Nội dung thông báo..."></textarea>
                </div>
              </div>
              <div class="modal-footer">
                <button class="btn btn-secondary" onclick="app.closeModal('announceModal')">Hủy</button>
                <button class="btn btn-primary" onclick="app.saveAnnouncement()">${ICONS.save} Đăng</button>
              </div>
            </div>
          </div>`;
        document.body.appendChild(el.firstElementChild);
      } else {
        const sel = document.getElementById('announceTargetDept');
        if (sel) sel.innerHTML = `<option value="">Toàn công ty</option>${deptOptions}`;
      }
    }
  }


  _buildAnnounceCard(a, isAdmin, PRIORITY, CATEGORY) {
    const [cls, lbl] = PRIORITY[a.priority] || PRIORITY.normal;
    const date = (a.created_at || '').replace('T', ' ').slice(0, 16);
    const catLabel = CATEGORY?.[a.category] || '';
    const expiry = a.expires_at ? `· Hết hạn ${a.expires_at}` : '';
    const target = a.target_dept_name ? `· ${a.target_dept_name}` : '· Toàn công ty';
    const readInfo = '';
    const unreadDot = !a.is_read ? `<span style="width:8px;height:8px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0"></span>` : '';
    const safeTitle = (a.title||'').replace(/'/g,"\\'");
    return `
      <div class="announce-card priority-${a.priority}${a.is_pinned ? ' pinned' : ''}${!a.is_read ? ' unread' : ''}"
           onclick="app.viewAnnouncement(${a.id})" style="cursor:pointer">
        <div class="announce-header">
          <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0">
            ${unreadDot}
            ${a.is_pinned ? '<span title="Đã ghim">📌</span>' : ''}
            <span class="badge ${cls}">${lbl}</span>
            <span class="badge badge-secondary">${catLabel}</span>
            <span class="announce-title">${a.title}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0" onclick="event.stopPropagation()">
            ${readInfo}
            ${isAdmin ? `
              <button class="btn btn-sm btn-secondary btn-icon" title="Xem ai đã đọc" onclick="app.showAnnounceReaders(${a.id})">${ICONS.users}</button>
              <button class="btn btn-sm btn-secondary btn-icon" onclick="app.openAnnounceModal(${a.id})">${ICONS.edit}</button>
              <button class="btn btn-sm btn-danger btn-icon" onclick="app.deleteAnnouncement(${a.id})">${ICONS.trash}</button>
            ` : ''}
          </div>
        </div>
        <div class="announce-preview">${(a.content || '').replace(/\n/g, '<br>')}</div>
        <div class="announce-footer">
          <span style="font-size:11.5px;color:var(--text-sub)">${a.created_by_name || ''} · ${date} ${target} ${expiry}</span>
          <span style="font-size:12px;color:var(--blue);font-weight:500">${!a.is_read ? '👁 Xem &amp; xác nhận đọc' : 'Xem chi tiết →'}</span>
        </div>
      </div>`;
  }

  async openAnnounceModal(id=null) {
    document.getElementById('announceModalTitle').textContent = id ? 'Sửa bảng tin' : 'Đăng bảng tin';
    document.getElementById('announceId').value = id || '';
    document.getElementById('announceTitle').value = '';
    document.getElementById('announcePriority').value = 'normal';
    document.getElementById('announceCategory').value = 'general';
    document.getElementById('announceTargetDept').value = '';
    document.getElementById('announceExpires').value = '';
    document.getElementById('announcePinned').checked = false;
    document.getElementById('announceContent').value = '';
    if (id) {
      const res = await this.api('GET', '/api/announcements');
      const a = (res?.data || []).find(x => x.id === id);
      if (a) {
        document.getElementById('announceTitle').value = a.title || '';
        document.getElementById('announcePriority').value = a.priority || 'normal';
        document.getElementById('announceCategory').value = a.category || 'general';
        document.getElementById('announceTargetDept').value = a.target_dept || '';
        document.getElementById('announceExpires').value = a.expires_at || '';
        document.getElementById('announcePinned').checked = !!a.is_pinned;
        document.getElementById('announceContent').value = a.content || '';
      }
    }
    document.getElementById('announceModal').style.display = 'flex';
  }

  async saveAnnouncement() {
    const id = document.getElementById('announceId').value;
    const body = {
      title:       document.getElementById('announceTitle').value.trim(),
      content:     document.getElementById('announceContent').value.trim(),
      priority:    document.getElementById('announcePriority').value,
      category:    document.getElementById('announceCategory').value,
      target_dept: document.getElementById('announceTargetDept').value || null,
      expires_at:  document.getElementById('announceExpires').value || null,
      is_pinned:   document.getElementById('announcePinned').checked ? 1 : 0,
    };
    if (!body.title || !body.content) { this.showNotification('Vui lòng nhập tiêu đề và nội dung', 'error'); return; }
    const res = id ? await this.api('PUT', `/api/announcements/${id}`, body) : await this.api('POST', '/api/announcements', body);
    if (res?.success) {
      this.showNotification(id ? 'Đã cập nhật' : 'Đã đăng bảng tin', 'success');
      this.closeModal('announceModal');
      this.renderAnnouncements();
    } else this.showNotification(res?.message || 'Lỗi lưu dữ liệu', 'error');
  }

  async viewAnnouncement(id) {
    const res = await this.api('GET', '/api/announcements');
    const a = (res?.data || []).find(x => x.id === id);
    if (!a) return;

    const PRIORITY = { urgent: ['badge-danger','Khẩn'], important: ['badge-warning','Quan trọng'], normal: ['badge-info','Thông thường'] };
    const [cls, lbl] = PRIORITY[a.priority] || PRIORITY.normal;
    const isAdmin = this.user?.role === 'admin';
    const wasRead = !!a.is_read;

    document.getElementById('announceDetailBadges').innerHTML = `<span class="badge ${cls}">${lbl}</span>`;
    document.getElementById('announceDetailTitle').textContent = a.title;
    document.getElementById('announceDetailMeta').innerHTML =
      `${a.created_by_name || ''} · ${(a.created_at||'').slice(0,16)} · ${a.target_dept_name || 'Toàn công ty'}${a.expires_at ? ' · Hết hạn ' + a.expires_at : ''}`;
    document.getElementById('announceDetailContent').textContent = a.content || '';

    const footer = document.getElementById('announceDetailFooter');
    footer.innerHTML = `
      <button class="btn btn-secondary" onclick="app.closeModal('announceDetailModal')">Đóng</button>
      ${!wasRead && !isAdmin ? `<button class="btn btn-primary" id="announceReadBtn" onclick="app._markRead(${id})">${ICONS.check} Xác nhận đã đọc</button>` : ''}`;

    document.getElementById('announceDetailModal').style.display = 'flex';

    // Admin xem cũng mark read (lưu vào DB)
    if (!wasRead) await this.api('POST', `/api/announcements/${id}/read`);
  }

  async _markRead(id) {
    await this.api('POST', `/api/announcements/${id}/read`);
    const btn = document.getElementById('announceReadBtn');
    if (btn) btn.outerHTML = `<span style="color:var(--green);font-size:13px;font-weight:600">${ICONS.check} Đã đọc</span>`;
    // Cập nhật dot trên card ngoài
    this.renderAnnouncements();
    this.closeModal('announceDetailModal');
  }

  async showAnnounceReaders(id) {
    const res = await this.api('GET', `/api/announcements/${id}/readers`);
    const readers = res?.data || [];
    document.getElementById('announceReadersList').innerHTML = readers.length
      ? `<table class="data-table"><thead><tr><th>Tài khoản</th><th>Đọc lúc</th></tr></thead><tbody>
          ${readers.map(r => `<tr><td>${r.username}</td><td style="color:var(--text-sub);font-size:12px">${(r.read_at||'').slice(0,16)}</td></tr>`).join('')}
        </tbody></table>`
      : '<p style="color:var(--text-sub);text-align:center;padding:24px">Chưa có ai đọc.</p>';
    document.getElementById('announceReadersModal').style.display = 'flex';
  }

  async deleteAnnouncement(id) {
    if (!confirm('Xóa bảng tin này?')) return;
    const res = await this.api('DELETE', `/api/announcements/${id}`);
    if (res?.success) { this.showNotification('Đã xóa', 'success'); this.renderAnnouncements(); }
    else this.showNotification(res?.message || 'Lỗi xóa', 'error');
  }
}

// ── Bootstrap ──────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => { window.app = new HRApp(); });
function logout() { window.app?.logout(); }
function toggleMobileMenu() {
  document.getElementById('sidebar')?.classList.toggle('open');
  document.getElementById('mobileOverlay')?.classList.toggle('show');
}
