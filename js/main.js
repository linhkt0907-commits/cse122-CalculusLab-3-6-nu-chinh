/* ============================================================
   CalculusLab – Lõi dùng chung cho mọi trang
   ------------------------------------------------------------
   Gồm: icon SVG, đăng nhập mô phỏng, phân quyền theo vai trò,
   dựng topbar/sidebar, toast, modal và vài hàm tiện ích.
   Nạp file này trong <head> để áp theme + chặn quyền sớm.
   ============================================================ */

/* ---------- 1. Bảng cấu hình trang ---------- */
const PAGE_META = {
  index: { role: 'guest', title: 'Trang chủ' },
  courses: { role: 'guest', title: 'Khóa học' },
  gallery: { role: 'guest', title: 'Gallery đồ thị' },
  login: { role: 'guest', title: 'Đăng nhập', bare: true },
  register: { role: 'guest', title: 'Đăng ký', bare: true },
  'forgot-password': { role: 'guest', title: 'Quên mật khẩu', bare: true },
  403: { role: 'guest', title: 'Không có quyền', bare: true },
  404: { role: 'guest', title: 'Không tìm thấy trang', bare: true },

  'lesson-view': { role: 'student', title: 'Bài giảng', section: 'Học tập' },
  practice: { role: 'student', title: 'Luyện tập', section: 'Học tập' },
  'exam-taking': { role: 'student', title: 'Làm bài kiểm tra', section: 'Học tập' },
  flashcards: { role: 'student', title: 'Flashcard công thức', section: 'Học tập' },
  'my-progress': { role: 'student', title: 'Bảng điểm & tiến độ', section: 'Tiến độ' },

  'lesson-editor': { role: 'teacher', title: 'Soạn bài giảng', section: 'Giảng dạy' },
  'assignment-manager': { role: 'teacher', title: 'Bài tập & đề kiểm tra', section: 'Giảng dạy' },
  grading: { role: 'teacher', title: 'Chấm bài', section: 'Giảng dạy' },
  'question-bank': { role: 'teacher', title: 'Ngân hàng câu hỏi', section: 'Giảng dạy' },
  'class-stats': { role: 'teacher', title: 'Thống kê lớp học', section: 'Giảng dạy' },

  'admin-dashboard': { role: 'admin', title: 'Bảng điều khiển', section: 'Quản trị' },
  'admin-users': { role: 'admin', title: 'Quản lý tài khoản', section: 'Quản trị' },
  'admin-courses': { role: 'admin', title: 'Khóa học & chương', section: 'Quản trị' },

  profile: { role: 'any', title: 'Hồ sơ cá nhân', section: 'Tài khoản' },
  settings: { role: 'any', title: 'Cài đặt', section: 'Tài khoản' },
  notifications: { role: 'any', title: 'Thông báo', section: 'Tài khoản' }
};

const ROLE_LABEL = { guest: 'Khách', student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị viên' };

/* ---------- 2. Tiện ích ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const initials = (name) => String(name || '?').replace(/(TS\.|ThS\.)/g, '').trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase();
const fmtDate = (iso) => {
  if (!iso || iso === '—') return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('vi-VN');
};
const fmtNum = (n) => Number(n ?? 0).toLocaleString('vi-VN');
const nowText = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};
const toDate = (s) => new Date(String(s || '').replace(' ', 'T'));

/* ---------- 3. Icon SVG ---------- */
const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>',
  clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.36.44.66.8.8H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
  spark: '<path d="M12 3l1.9 4.9L19 9.8l-4.3 1.9L12 18l-1.9-4.3L6 11.9l4.1-1.9z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  arrow: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
  menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  x: '<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
  grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.2 2.7 3 6 3s6-1.8 6-3v-5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  play: '<path d="M5 3l14 9-14 9V3z"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  down: '<path d="M6 9l6 6 6-6"/>'
};

const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ---------- 4. Theme ---------- */
const Theme = {
  get() { return localStorage.getItem('cl.theme') || 'light'; },
  apply(t) {
    document.documentElement.dataset.theme = t;
    localStorage.setItem('cl.theme', t);
  },
  toggle() {
    this.apply(this.get() === 'dark' ? 'light' : 'dark');
    $$('[data-theme-icon]').forEach((el) => { el.innerHTML = icon(this.get() === 'dark' ? 'sun' : 'moon'); });
  }
};
Theme.apply(Theme.get());

/* ---------- 5. Đăng nhập mô phỏng ---------- */
const USER_KEY = 'calculuslab.user.v1';
const Auth = {
  user() {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
  },
  login(user) {
    localStorage.setItem(USER_KEY, JSON.stringify({
      id: user.id, name: user.name, email: user.email, role: user.role, code: user.code
    }));
  },
  logout() {
    localStorage.removeItem(USER_KEY);
  },
  home(role) {
    return { student: 'lesson-view.html', teacher: 'assignment-manager.html', admin: 'admin-dashboard.html' }[role] || 'index.html';
  }
};

/* ---------- 6. Toast + Modal ---------- */
function toast(message, type = 'ok') {
  let box = $('#toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const ic = type === 'danger' ? 'alert' : type === 'warn' ? 'clock' : 'check';
  el.innerHTML = `${icon(ic)}<div>${esc(message)}</div>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

const Modal = {
  open(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  },
  close(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('open');
    document.body.style.overflow = '';
  },
  closeAll() {
    $$('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
};

document.addEventListener('click', (e) => {
  const closer = e.target.closest('[data-close]');
  if (closer) Modal.close(closer.getAttribute('data-close') || closer.closest('.modal-backdrop')?.id);
  if (e.target.classList.contains('modal-backdrop')) Modal.closeAll();
  // đóng dropdown khi bấm ra ngoài
  if (!e.target.closest('.menu-wrap')) $$('.dropdown.open').forEach((d) => d.classList.remove('open'));
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') Modal.closeAll(); });

/* Hộp thoại xác nhận dùng lại cho các thao tác xoá / đóng */
const Confirm = {
  ask(message, onOk, { title = 'Xác nhận thao tác', okText = 'Đồng ý', danger = false } = {}) {
    let box = document.getElementById('clConfirm');
    if (!box) {
      box = document.createElement('div');
      box.id = 'clConfirm';
      box.className = 'modal-backdrop';
      document.body.appendChild(box);
    }
    box.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-head"><h3>${esc(title)}</h3>
          <button class="icon-btn" type="button" data-close="clConfirm" aria-label="Đóng">✕</button></div>
        <div class="modal-body"><p style="margin:0">${esc(message)}</p></div>
        <div class="modal-foot">
          <button class="btn" type="button" data-close="clConfirm">Hủy</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button" id="clConfirmOk">${esc(okText)}</button>
        </div>
      </div>`;
    Modal.open('clConfirm');
    document.getElementById('clConfirmOk').onclick = () => {
      Modal.close('clConfirm');
      onOk();
    };
  }
};

/* ---------- 7. Cấu hình điều hướng ---------- */
const NAV = {
  student: [
    { group: 'Học tập', links: [
      { page: 'lesson-view', label: 'Bài giảng', ic: 'book' },
      { page: 'practice', label: 'Luyện tập', ic: 'pen' },
      { page: 'exam-taking', label: 'Kiểm tra', ic: 'clock' },
      { page: 'flashcards', label: 'Flashcard', ic: 'layers' }
    ] },
    { group: 'Tiến độ', links: [{ page: 'my-progress', label: 'Bảng điểm & tiến độ', ic: 'chart' }] },
    { group: 'Tài khoản', links: [
      { page: 'notifications', label: 'Thông báo', ic: 'bell' },
      { page: 'profile', label: 'Hồ sơ', ic: 'user' },
      { page: 'settings', label: 'Cài đặt', ic: 'gear' }
    ] }
  ],
  teacher: [
    { group: 'Giảng dạy', links: [
      { page: 'lesson-editor', label: 'Soạn bài giảng', ic: 'edit' },
      { page: 'assignment-manager', label: 'Bài tập & đề', ic: 'clip' },
      { page: 'grading', label: 'Chấm bài', ic: 'check' },
      { page: 'question-bank', label: 'Ngân hàng câu hỏi', ic: 'layers' },
      { page: 'class-stats', label: 'Thống kê lớp', ic: 'chart' }
    ] },
    { group: 'Tài khoản', links: [
      { page: 'notifications', label: 'Thông báo', ic: 'bell' },
      { page: 'profile', label: 'Hồ sơ', ic: 'user' },
      { page: 'settings', label: 'Cài đặt', ic: 'gear' }
    ] }
  ],
  admin: [
    { group: 'Quản trị', links: [
      { page: 'admin-dashboard', label: 'Bảng điều khiển', ic: 'grid' },
      { page: 'admin-users', label: 'Quản lý tài khoản', ic: 'users' },
      { page: 'admin-courses', label: 'Khóa học & chương', ic: 'layers' }
    ] },
    { group: 'Tài khoản', links: [
      { page: 'notifications', label: 'Thông báo', ic: 'bell' },
      { page: 'profile', label: 'Hồ sơ', ic: 'user' },
      { page: 'settings', label: 'Cài đặt', ic: 'gear' }
    ] }
  ]
};

/* ---------- 8. Dựng giao diện ---------- */
function buildTopbar(page, meta, user) {
  const isGuestPage = meta.role === 'guest';
  const themeBtn = `<button class="icon-btn" type="button" data-theme-toggle aria-label="Đổi giao diện sáng/tối"><span data-theme-icon>${icon(Theme.get() === 'dark' ? 'sun' : 'moon')}</span></button>`;

  let right;
  if (user) {
    const unread = Store.load().notifications.filter((n) => !n.read && (n.role === user.role || n.role === 'all')).length;
    right = `
      <a class="icon-btn" href="notifications.html" aria-label="Thông báo" style="position:relative">
        ${icon('bell')}
        ${unread ? `<span style="position:absolute;top:-4px;right:-4px;background:var(--danger);color:#fff;font-size:.64rem;font-weight:800;border-radius:99px;min-width:16px;height:16px;display:grid;place-items:center;padding:0 3px">${unread}</span>` : ''}
      </a>
      ${themeBtn}
      <div class="menu-wrap">
        <button class="user-chip" type="button" data-menu-toggle>
          <span class="avatar">${esc(initials(user.name))}</span>
          <span class="uname">${esc(user.name)}</span>
          ${icon('down')}
        </button>
        <div class="dropdown" id="userMenu">
          <div class="dd-head">
            <strong>${esc(user.name)}</strong>
            <span>${ROLE_LABEL[user.role]} · ${esc(user.code || '')}</span>
          </div>
          <div class="sep"></div>
          <a href="${Auth.home(user.role)}">${icon('grid')} Vào lớp học</a>
          <a href="profile.html">${icon('user')} Hồ sơ cá nhân</a>
          <a href="settings.html">${icon('gear')} Cài đặt</a>
          <div class="sep"></div>
          <button type="button" data-logout>${icon('logout')} Đăng xuất</button>
        </div>
      </div>`;
  } else {
    right = `${themeBtn}
      <a class="btn btn-ghost btn-sm" href="login.html">Đăng nhập</a>
      <a class="btn btn-primary btn-sm" href="register.html">Đăng ký</a>`;
  }

  const links = isGuestPage ? `
    <nav class="nav-links" id="navLinks">
      <a href="index.html" class="${page === 'index' ? 'active' : ''}">Trang chủ</a>
      <a href="courses.html" class="${page === 'courses' ? 'active' : ''}">Khóa học</a>
      <a href="gallery.html" class="${page === 'gallery' ? 'active' : ''}">Gallery đồ thị</a>
      ${user ? `<a href="${Auth.home(user.role)}">Lớp học</a>` : ''}
    </nav>` : `<div class="topbar-spacer"></div>
    <div class="crumbs">
      <span class="badge badge-brand">${esc(meta.section || '')}</span>
      <span class="muted small">/ ${esc(meta.title)}</span>
    </div>`;

  return `
    <div class="topbar-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark">∫</span>
      </a>
      ${isGuestPage ? `<button class="icon-btn nav-toggle" type="button" data-nav-toggle aria-label="Mở menu">${icon('menu')}</button>` : ''}
      ${links}
      ${isGuestPage ? '<div class="topbar-spacer"></div>' : ''}
      ${right}
    </div>`;
}

function buildSidebar(page, user) {
  const groups = NAV[user.role] || [];
  const blocks = groups.map((g) => `
    <div class="sb-group">
      <div class="sb-title">${esc(g.group)}</div>
      ${g.links.map((l) => `<a class="sb-link ${page === l.page ? 'active' : ''}" href="${l.page}.html">${icon(l.ic)} ${esc(l.label)}</a>`).join('')}
    </div>`).join('');
  return `
    <div class="sb-role">
      <span class="avatar">${esc(initials(user.name))}</span>
      <div><strong>${esc(user.name)}</strong><span>${ROLE_LABEL[user.role]}</span></div>
    </div>
    ${blocks}
    <div class="sb-foot">
      <a href="index.html">← Về trang công khai</a><br>
      CalculusLab v1.0 · Demo học phần CSE122
    </div>`;
}

function buildFooter() {
  return `
    <div class="container footer-grid">
      <div>
        <strong style="color:var(--ink)">CalculusLab</strong> — Hệ thống hỗ trợ dạy &amp; học Toán cao cấp.<br>
        Sản phẩm nguyên mẫu cho bài tập lớn CSE122 · Nhóm 3 sinh viên · Dữ liệu giả lập.
      </div>
      <div class="row" style="gap:1.2rem">
        <a href="index.html">Trang chủ</a>
        <a href="courses.html">Khóa học</a>
        <a href="gallery.html">Gallery</a>
        <a href="login.html">Đăng nhập</a>
      </div>
    </div>`;
}

/* ---------- 9. Phân quyền + khởi động ---------- */
const pageFromUrl = () => {
  const file = location.pathname.split('/').pop().replace(/\.html$/i, '');
  return file || 'index';
};

const App = {
  page: pageFromUrl(),
  meta: {},
  user: null,
  allowed: false,

  ready(cb) {
    if (!this.allowed) return;
    this._queue.push(cb);
  },
  _queue: []
};

(function boot() {
  const page = App.page;
  const meta = PAGE_META[page] || { role: 'guest', title: page };
  App.meta = meta;
  const user = Auth.user();
  App.user = user;

  // Chặn quyền trước khi trang kịp hiển thị nội dung
  if (meta.role !== 'guest') {
    if (!user) {
      location.replace(`login.html?next=${encodeURIComponent(page + '.html')}`);
      return;
    }
    if (meta.role !== 'any' && user.role !== meta.role) {
      location.replace('403.html');
      return;
    }
  }
  App.allowed = true;

  document.addEventListener('DOMContentLoaded', () => {
    const topbar = document.getElementById('topbar');
    if (topbar && !meta.bare) {
      topbar.className = 'topbar';
      topbar.innerHTML = buildTopbar(page, meta, user);
    }
    const sidebar = document.getElementById('sidebar');
    if (sidebar && user) sidebar.className = 'sidebar', sidebar.innerHTML = buildSidebar(page, user);
    const footer = document.getElementById('footer');
    if (footer) footer.className = 'footer', footer.innerHTML = buildFooter();
    document.title = `${meta.title} · CalculusLab`;

    // Theme toggle
    $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => Theme.toggle()));
    // Menu người dùng
    $$('[data-menu-toggle]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      $('#userMenu')?.classList.toggle('open');
    }));
    // Menu mobile
    $$('[data-nav-toggle]').forEach((b) => b.addEventListener('click', () => $('#navLinks')?.classList.toggle('open')));
    // Đăng xuất
    $$('[data-logout]').forEach((b) => b.addEventListener('click', () => {
      Auth.logout();
      toast('Đã đăng xuất khỏi CalculusLab.');
      setTimeout(() => location.href = 'index.html', 450);
    }));

    App._queue.forEach((cb) => cb());
  });
})();

/* ---------- 10. Mẫu HTML trạng thái dùng lại ---------- */
const UI = {
  skeleton(rows = 3) {
    return `<div class="stack">${Array.from({ length: rows }).map(() => '<div class="skeleton" style="height:56px"></div>').join('')}</div>`;
  },
  empty(title = 'Chưa có dữ liệu', desc = 'Nội dung sẽ xuất hiện khi có dữ liệu mới.', action = '') {
    return `<div class="empty"><div class="empty-mark">∅</div><h3>${esc(title)}</h3><p class="small">${esc(desc)}</p>${action}</div>`;
  },
  error(msg = 'Không tải được dữ liệu.', retryId = 'retryBtn') {
    return `<div class="empty"><div class="empty-mark" style="color:var(--danger)">!</div>
      <h3>Đã xảy ra lỗi</h3><p class="small">${esc(msg)}</p>
      <button class="btn btn-sm" type="button" id="${retryId}">${icon('gear')} Thử lại</button></div>`;
  },
  badge(text, tone = 'muted') { return `<span class="badge badge-${tone}">${esc(text)}</span>`; },
  pct(v) { return `${Math.round(v)}%`; }
};

/* Bảng ánh xạ trạng thái -> nhãn + màu */
const STATUS = {
  user: {
    active: { text: 'Đang hoạt động', tone: 'ok' },
    pending: { text: 'Chờ duyệt', tone: 'warn' },
    locked: { text: 'Đã khóa', tone: 'muted' },
    rejected: { text: 'Bị từ chối', tone: 'danger' }
  },
  lesson: {
    published: { text: 'Đã xuất bản', tone: 'ok' },
    draft: { text: 'Bản nháp', tone: 'muted' }
  },
  assignment: {
    open: { text: 'Đang mở', tone: 'ok' },
    closed: { text: 'Đã đóng', tone: 'muted' },
    draft: { text: 'Bản nháp', tone: 'warn' }
  },
  submission: {
    pending: { text: 'Chờ chấm', tone: 'warn' },
    graded: { text: 'Đã chấm', tone: 'ok' }
  },
  course: {
    active: { text: 'Đang mở', tone: 'ok' },
    archived: { text: 'Lưu trữ', tone: 'muted' }
  },
  difficulty: {
    de: { text: 'Dễ', tone: 'ok' },
    trung_binh: { text: 'Trung bình', tone: 'warn' },
    kho: { text: 'Khó', tone: 'danger' }
  }
};

function statusBadge(kind, key) {
  const s = STATUS[kind]?.[key];
  if (!s) return UI.badge(key || '—', 'muted');
  return UI.badge(s.text, s.tone);
}
