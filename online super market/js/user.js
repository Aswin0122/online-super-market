/**
 * ============================================
 * user.js — User Registration, Login & Dashboard
 * Online Supermarket Website
 * ============================================
 */

// ── Register User ──
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPass').value.trim();
  const errorEl = document.getElementById('regError');
  const successEl = document.getElementById('regSuccess');

  errorEl.style.display = 'none';
  successEl.style.display = 'none';

  // Validation
  if (!name || !email || !phone || !password) {
    errorEl.textContent = 'Please fill in all fields';
    errorEl.style.display = 'block';
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    errorEl.textContent = 'Please enter a valid 10-digit phone number';
    errorEl.style.display = 'block';
    return;
  }
  if (password.length < 4) {
    errorEl.textContent = 'Password must be at least 4 characters';
    errorEl.style.display = 'block';
    return;
  }

  // Check existing users
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(u => u.email === email)) {
    errorEl.textContent = 'An account with this email already exists';
    errorEl.style.display = 'block';
    return;
  }

  // Save user
  const newUser = { id: Date.now(), name, email, phone, password, joinDate: new Date().toLocaleDateString('en-IN') };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  successEl.textContent = 'Account created successfully! You can now login.';
  successEl.style.display = 'block';
  e.target.reset();

  // Switch to login tab after 1.5s
  setTimeout(() => {
    document.getElementById('login-tab').click();
  }, 1500);
}

// ── Login User ──
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPass').value.trim();
  const errorEl = document.getElementById('loginError');

  errorEl.style.display = 'none';

  if (!email || !password) {
    errorEl.textContent = 'Please fill in all fields';
    errorEl.style.display = 'block';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    window.location.href = 'user-dashboard.html';
  } else {
    errorEl.textContent = 'Invalid email or password';
    errorEl.style.display = 'block';
    const card = document.querySelector('.auth-card');
    if (card) {
      card.style.animation = 'shake .5s ease';
      setTimeout(() => card.style.animation = '', 500);
    }
  }
}

// ── Check User Auth ──
function checkUserAuth() {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  if (!user) {
    window.location.href = 'user-login.html';
    return null;
  }
  return user;
}

// ── Logout User ──
function userLogout() {
  localStorage.removeItem('loggedInUser');
  window.location.href = 'user-login.html';
}

// ── Render User Dashboard ──
function renderUserDashboard() {
  const user = checkUserAuth();
  if (!user) return;

  const el = id => document.getElementById(id);

  // Profile info
  if (el('userName')) el('userName').textContent = user.name;
  if (el('userEmail')) el('userEmail').textContent = user.email;
  if (el('userPhone')) el('userPhone').textContent = user.phone;
  if (el('userJoinDate')) el('userJoinDate').textContent = user.joinDate || 'N/A';
  if (el('userAvatar')) el('userAvatar').textContent = user.name.charAt(0).toUpperCase();

  // Get user orders (matched by phone)
  const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
  const userOrders = allOrders.filter(o => o.customer.phone === user.phone);

  // Stats
  if (el('userTotalOrders')) el('userTotalOrders').textContent = userOrders.length;
  const totalSpent = userOrders.reduce((s, o) => s + o.total, 0);
  if (el('userTotalSpent')) el('userTotalSpent').textContent = `₹${totalSpent.toLocaleString('en-IN')}`;
  const totalItemsBought = userOrders.reduce((s, o) => s + o.items.reduce((is, i) => is + i.qty, 0), 0);
  if (el('userTotalItems')) el('userTotalItems').textContent = totalItemsBought;

  // Orders table
  const tbody = el('userOrdersBody');
  if (!tbody) return;

  if (userOrders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-4 text-muted">
          <i class="fas fa-shopping-bag" style="font-size:2rem;display:block;margin-bottom:.5rem"></i>
          You haven't placed any orders yet
          <br><a href="products.html" style="color:var(--primary);font-weight:600;text-decoration:none">Start Shopping →</a>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = userOrders.map(order => {
    const status = order.status || 'Pending';
    const statusColors = {
      'Pending': 'background:rgba(239,68,68,.1);color:#ef4444',
      'Processing': 'background:rgba(245,158,11,.1);color:#d97706',
      'Shipped': 'background:rgba(59,130,246,.1);color:#3b82f6',
      'Delivered': 'background:rgba(16,185,129,.1);color:#10b981'
    };
    return `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>${order.items.map(i => `${i.name} x${i.qty}`).join('<br>')}</td>
      <td><strong>₹${order.total}</strong></td>
      <td><small>${order.date}</small></td>
      <td><span class="status-badge" style="padding:.35rem .85rem;border-radius:50px;font-size:.78rem;font-weight:600;${statusColors[status] || ''}">${status}</span></td>
    </tr>
  `;
  }).join('');
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Login form
  const loginForm = document.getElementById('userLoginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLogin);

  // Register form
  const regForm = document.getElementById('userRegisterForm');
  if (regForm) regForm.addEventListener('submit', handleRegister);

  // Dashboard
  if (document.getElementById('userOrdersBody')) {
    renderUserDashboard();
  }
});

// ── Shake animation (reuse) ──
if (!document.querySelector('style[data-shake]')) {
  const s = document.createElement('style');
  s.setAttribute('data-shake', '');
  s.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}`;
  document.head.appendChild(s);
}
