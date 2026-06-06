// ══════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════

const virtualSessions = [
  { id: 'VS-01', instructor: 'Dr. Ahmed Karim',   title: 'Intro to Computer Science',   date: 'Mon Jan 6',  time: '7:00 PM' },
  { id: 'VS-02', instructor: 'Dr. Ahmed Karim',   title: 'How Computers Work',           date: 'Wed Jan 8',  time: '7:00 PM' },
  { id: 'VS-03', instructor: 'Eng. Sara Mostafa', title: 'Python Fundamentals',          date: 'Mon Jan 13', time: '7:00 PM' },
  { id: 'VS-04', instructor: 'Eng. Sara Mostafa', title: 'Control Flow & Loops',         date: 'Wed Jan 15', time: '7:00 PM' },
  { id: 'VS-05', instructor: 'Dr. Khaled Hassan', title: 'Data Structures',              date: 'Mon Jan 20', time: '7:00 PM' },
  { id: 'VS-06', instructor: 'Dr. Khaled Hassan', title: 'Algorithms & Complexity',      date: 'Wed Jan 22', time: '7:00 PM' },
  { id: 'VS-07', instructor: 'Eng. Nour Ibrahim', title: 'Web Dev Basics',               date: 'Mon Jan 27', time: '7:00 PM' },
  { id: 'VS-08', instructor: 'Eng. Nour Ibrahim', title: 'HTML & CSS Deep Dive',         date: 'Wed Jan 29', time: '7:00 PM' },
  { id: 'VS-09', instructor: 'Eng. Omar Farouk',  title: 'JavaScript Essentials',        date: 'Mon Feb 3',  time: '7:00 PM' },
  { id: 'VS-10', instructor: 'Dr. Ahmed Karim',   title: 'OOP Concepts',                 date: 'Wed Feb 5',  time: '7:00 PM' },
  { id: 'VS-11', instructor: 'Dr. Khaled Hassan', title: 'Databases & SQL',              date: 'Mon Feb 10', time: '7:00 PM' },
  { id: 'VS-12', instructor: 'Dr. Ahmed Karim',   title: 'Final Project Review',         date: 'Wed Feb 12', time: '7:00 PM' },
];

const practicalSessions = [
  { id: 'PS-01', instructor: 'Eng. Sara Mostafa', title: 'Coding Environment Setup',  date: 'Sat Jan 11', time: '11:00 AM', location: 'Digital Heroes Lab, Cairo — Hall A' },
  { id: 'PS-02', instructor: 'Eng. Omar Farouk',  title: 'Python Hands-On Practice',  date: 'Sat Jan 18', time: '11:00 AM', location: 'Digital Heroes Lab, Cairo — Hall B' },
  { id: 'PS-03', instructor: 'Eng. Nour Ibrahim', title: 'Web Design Workshop',        date: 'Sat Jan 25', time: '11:00 AM', location: 'Zynx Tech Center — Room 201' },
  { id: 'PS-04', instructor: 'Eng. Omar Farouk',  title: 'JavaScript & DOM Lab',       date: 'Sat Feb 1',  time: '11:00 AM', location: 'Zynx Tech Center — Room 201' },
  { id: 'PS-05', instructor: 'Dr. Khaled Hassan', title: 'Database Design Lab',        date: 'Sat Feb 8',  time: '11:00 AM', location: 'Digital Heroes Lab, Cairo — Hall A' },
  { id: 'PS-06', instructor: 'Dr. Ahmed Karim',   title: 'Capstone Project Day',       date: 'Sat Feb 15', time: '10:00 AM', location: 'Zynx HQ — Main Hall' },
];

const courses = [
  { lang: 'Python',           icon: '🐍', hours: 40, sessions: 12, level: 'Beginner → Advanced',      topics: ['Variables & Types','Control Flow','Functions','OOP','File I/O','Libraries','Projects'],          desc: 'The most beginner-friendly language. Perfect for data science, automation, and AI.' },
  { lang: 'JavaScript',       icon: '⚡', hours: 48, sessions: 14, level: 'Beginner → Advanced',      topics: ['DOM','ES6+','Async/Await','APIs','React Intro','Node.js','Projects'],                          desc: 'The language of the web. Build interactive frontends and powerful backends.' },
  { lang: 'C++',              icon: '⚙️', hours: 36, sessions: 10, level: 'Intermediate',             topics: ['Pointers','Memory','OOP','STL','Templates','Algorithms','Systems'],                            desc: 'Close to the machine. Essential for competitive programming and systems development.' },
  { lang: 'Java',             icon: '☕', hours: 44, sessions: 12, level: 'Beginner → Advanced',      topics: ['OOP','Collections','Threads','Spring Intro','Android Basics','Design Patterns','Projects'],    desc: 'Write once, run anywhere. Industry standard for enterprise and Android development.' },
  { lang: 'HTML & CSS',       icon: '🎨', hours: 24, sessions: 8,  level: 'Beginner',                 topics: ['Markup','Selectors','Flexbox','Grid','Responsive','Animations','Frameworks'],                  desc: 'The foundation of every website. Master structure and style before diving into JS.' },
  { lang: 'SQL',              icon: '🗄️', hours: 20, sessions: 6,  level: 'Beginner → Intermediate', topics: ['SELECT','JOINs','Aggregations','Indexes','Transactions','Design','Projects'],                   desc: 'Speak fluently with databases. Essential for backend developers and data analysts.' },
  { lang: 'Computer Science', icon: '🧠', hours: 32, sessions: 10, level: 'Foundation',               topics: ['Binary','Logic Gates','OS Concepts','Networks','Algorithms','Security','History'],             desc: 'The theory behind everything. Understand how computers truly work from the ground up.' },
];

// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let currentUser = null;
let activeFilter = 'All Languages';

// ══════════════════════════════════════════════
// LOCALSTORAGE HELPERS
// ══════════════════════════════════════════════
function getUsers() {
  try { return JSON.parse(localStorage.getItem('dh_users') || '{}'); } catch { return {}; }
}
function getSession() {
  try { return JSON.parse(localStorage.getItem('dh_session') || 'null'); } catch { return null; }
}
function saveSession(user) { localStorage.setItem('dh_session', JSON.stringify(user)); }
function clearSession()    { localStorage.removeItem('dh_session'); }

// ══════════════════════════════════════════════
// PAGE NAVIGATION
// ══════════════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.getElementById('nav-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ══════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════
function showToast(msg, type = 'purple') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'teal' ? ' teal' : '');
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

// ══════════════════════════════════════════════
// MODALS
// ══════════════════════════════════════════════
function openModal(type) {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.getElementById('modal-signup').style.display = type === 'signup' ? 'block' : 'none';
  document.getElementById('modal-login').style.display  = type === 'login'  ? 'block' : 'none';
  document.querySelectorAll('.form-error').forEach(e => e.remove());
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function switchModal(type) {
  document.getElementById('modal-signup').style.display = type === 'signup' ? 'block' : 'none';
  document.getElementById('modal-login').style.display  = type === 'login'  ? 'block' : 'none';
  document.querySelectorAll('.form-error').forEach(e => e.remove());
}

function showFieldError(inputId, msg) {
  const input = document.getElementById(inputId);
  const old = input.parentElement.querySelector('.form-error');
  if (old) old.remove();
  const err = document.createElement('div');
  err.className = 'form-error';
  err.textContent = msg;
  err.style.cssText = 'color:#f87171;font-size:12px;margin-top:4px;';
  input.parentElement.appendChild(err);
  input.style.borderColor = '#f87171';
  input.addEventListener('input', () => { err.remove(); input.style.borderColor = ''; }, { once: true });
}

// ══════════════════════════════════════════════
// AUTH — LOGIN + SIGNUP
// ══════════════════════════════════════════════
function handleSignup(e) {
  if (e) e.preventDefault();

  const name     = document.getElementById('signup-name').value.trim();
  const email    = document.getElementById('signup-email').value.trim().toLowerCase();
  const phone    = document.getElementById('signup-phone').value.trim();
  const password = document.getElementById('signup-password').value;

  if (!name)     { showFieldError('signup-name',     'الاسم مطلوب'); return false; }
  if (!email)    { showFieldError('signup-email',    'الإيميل مطلوب'); return false; }
  if (!phone)    { showFieldError('signup-phone',    'رقم الهاتف مطلوب'); return false; }
  if (!/^[0-9+\s\-]{7,15}$/.test(phone)) { showFieldError('signup-phone', 'رقم الهاتف غير صحيح'); return false; }
  if (!password) { showFieldError('signup-password', 'كلمة المرور مطلوبة'); return false; }
  if (password.length < 6) { showFieldError('signup-password', 'كلمة المرور على الأقل 6 أحرف'); return false; }

  const users = getUsers();
  if (users[email]) { showFieldError('signup-email', 'الإيميل ده مسجل قبل كده — حاول تسجل دخول'); return false; }

  const form = document.getElementById('signup-form');
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() }).catch(() => {});

  const user = { name, email, phone, firstName: name.split(' ')[0], password, joinedAt: new Date().toISOString() };
  users[email] = user;
  localStorage.setItem('dh_users', JSON.stringify(users));

  const sessionUser = { name: user.name, email: user.email, firstName: user.firstName };
  saveSession(sessionUser);
  currentUser = sessionUser;

  closeModal();
  updateNavAuth();
  showToast('Welcome to Digital Heroes, ' + currentUser.firstName + '! 🎉');
  return false;
}

function handleLogin() {
  const email    = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  if (!email)    { showFieldError('login-email',    'الإيميل مطلوب'); return; }
  if (!password) { showFieldError('login-password', 'كلمة المرور مطلوبة'); return; }

  const users = getUsers();
  const user  = users[email];

  if (!user) {
    showFieldError('login-email', 'الإيميل ده مش موجود — تواصل معنا للتسجيل');
    return;
  }
  if (user.password !== password) {
    showFieldError('login-password', 'كلمة المرور غلط');
    return;
  }

  const sessionUser = { name: user.name, email: user.email, firstName: user.firstName };
  saveSession(sessionUser);
  currentUser = sessionUser;

  closeModal();
  updateNavAuth();
  showToast('Welcome back, ' + currentUser.firstName + '! 👋');
}

function handleLogout() {
  currentUser = null;
  clearSession();
  updateNavAuth();
  showToast('Logged out successfully');
}

function updateNavAuth() {
  const actions = document.getElementById('nav-actions');
  if (currentUser) {
    actions.innerHTML = `
      <div class="user-pill">
        <span class="user-dot"></span>
        <span>${currentUser.firstName}</span>
      </div>
      <button class="btn btn-outline btn-sm" onclick="handleLogout()">Logout</button>
    `;
  } else {
    actions.innerHTML = `
      <button class="btn btn-outline" onclick="openModal('login')">Log In</button>
      <button class="btn btn-purple" onclick="openModal('signup')">Sign Up</button>
    `;
  }
}

// ── Restore session ──
(function restoreSession() {
  const saved = getSession();
  if (saved) {
    const users = getUsers();
    if (users[saved.email]) { currentUser = saved; } else { clearSession(); }
  }
})();

// ══════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════
function getInitials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('');
}

function handleJoinSession(title) {
  if (!currentUser) { openModal('login'); showToast('Please log in to access session links'); }
  else { showToast('Opening session link... 🔗'); }
}

function handleEnroll(lang) {
  if (!currentUser) { openModal('signup'); }
  else { showToast('Enrolled in ' + lang + ' course! Start learning 🚀', 'purple'); }
}

function handleViewMap(location) {
  showToast('📍 ' + location, 'teal');
}

// ══════════════════════════════════════════════
// RENDER: VIRTUAL SESSIONS
// ══════════════════════════════════════════════
function renderVirtualSessions() {
  const grid = document.getElementById('virtual-grid');
  grid.innerHTML = virtualSessions.map(s => `
    <div class="session-card">
      <div class="session-top">
        <span class="session-num">${s.id}</span>
        <span class="session-badge badge-virtual">Virtual</span>
      </div>
      <div class="session-title">${s.title}</div>
      <div class="session-meta">📅 ${s.date} &nbsp;·&nbsp; ⏰ ${s.time}</div>
      <div class="session-instructor">
        <div class="avatar avatar-purple">${getInitials(s.instructor)}</div>
        <span class="instructor-name">${s.instructor}</span>
      </div>
      <button class="btn btn-purple btn-sm" style="width:100%;" onclick="handleJoinSession('${s.title}')">Join Session Link</button>
    </div>
  `).join('');
}

// ══════════════════════════════════════════════
// RENDER: PRACTICAL SESSIONS
// ══════════════════════════════════════════════
function renderPracticalSessions() {
  const grid = document.getElementById('practical-grid');
  grid.innerHTML = practicalSessions.map(s => `
    <div class="session-card practical">
      <div class="session-top">
        <span class="session-num">${s.id}</span>
        <span class="session-badge badge-practical">Practical</span>
      </div>
      <div class="session-title">${s.title}</div>
      <div class="session-meta">📅 ${s.date} &nbsp;·&nbsp; ⏰ ${s.time}</div>
      <div class="session-meta">📍 ${s.location}</div>
      <div class="session-instructor">
        <div class="avatar avatar-teal">${getInitials(s.instructor)}</div>
        <span class="instructor-name">${s.instructor}</span>
      </div>
      <button class="btn btn-teal btn-sm" style="width:100%;" onclick="handleViewMap('${s.location}')">View on Map</button>
    </div>
  `).join('');
}

// ══════════════════════════════════════════════
// RENDER: COURSES
// ══════════════════════════════════════════════
function renderFilterTabs() {
  const tabs = document.getElementById('filter-tabs');
  const langs = ['All Languages', ...courses.map(c => c.lang)];
  tabs.innerHTML = langs.map(l => `
    <button class="filter-tab ${l === 'All Languages' ? 'active' : ''}"
      onclick="filterCourses('${l}', this)">${l}</button>
  `).join('');
}

function filterCourses(lang, btn) {
  activeFilter = lang;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderCourseCards();
}

function renderCourseCards() {
  const grid = document.getElementById('courses-grid');
  const filtered = activeFilter === 'All Languages' ? courses : courses.filter(c => c.lang === activeFilter);
  grid.innerHTML = filtered.map(c => `
    <div class="course-card">
      <div class="course-icon">${c.icon}</div>
      <div class="course-name">${c.lang}</div>
      <p class="course-desc">${c.desc}</p>
      <div class="course-meta">
        <span class="meta-tag">⏱ ${c.hours}h</span>
        <span class="meta-tag">📚 ${c.sessions} sessions</span>
        <span class="meta-tag purple">📊 ${c.level}</span>
      </div>
      <div class="course-topics">
        <div class="topics-label">Topics covered</div>
        <div class="topics-list">
          ${c.topics.map(t => `<span class="topic-chip">${t}</span>`).join('')}
        </div>
      </div>
      <button class="btn btn-purple btn-sm" onclick="handleEnroll('${c.lang}')">Enroll Now</button>
    </div>
  `).join('');
}

// ══════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════
renderVirtualSessions();
renderPracticalSessions();
renderFilterTabs();
renderCourseCards();
updateNavAuth();