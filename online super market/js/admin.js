/**
 * ============================================
 * admin.js — Admin Login, Dashboard & Product Management
 * Online Supermarket Website
 * ============================================
 */

// ── Admin Credentials ──
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

// ── Admin Login ──
function handleAdminLogin(e) {
  e.preventDefault();
  const username = document.getElementById('adminUser').value.trim();
  const password = document.getElementById('adminPass').value.trim();
  const errorEl = document.getElementById('loginError');

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    localStorage.setItem('adminLoggedIn', 'true');
    window.location.href = 'admin-dashboard.html';
  } else {
    if (errorEl) {
      errorEl.textContent = 'Invalid username or password!';
      errorEl.style.display = 'block';
      const card = document.querySelector('.admin-login-card');
      card.style.animation = 'shake .5s ease';
      setTimeout(() => card.style.animation = '', 500);
    }
  }
}

// ── Check Admin Auth ──
function checkAdminAuth() {
  if (localStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin-login.html';
  }
}

// ── Admin Logout ──
function adminLogout() {
  localStorage.removeItem('adminLoggedIn');
  window.location.href = 'admin-login.html';
}

// ── Render Dashboard ──
function renderDashboard() {
  checkAdminAuth();

  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];

  // Stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalItems = orders.reduce((s, o) => s + o.items.reduce((is, i) => is + i.qty, 0), 0);
  const customers = new Set(orders.map(o => o.customer.phone)).size;

  const el = id => document.getElementById(id);
  if (el('statOrders')) el('statOrders').textContent = totalOrders;
  if (el('statRevenue')) el('statRevenue').textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
  if (el('statItems')) el('statItems').textContent = totalItems;
  if (el('statCustomers')) el('statCustomers').textContent = customers;
  if (el('statProducts')) el('statProducts').textContent = adminProducts.length;

  // Orders table
  renderOrdersTable(orders);

  // Admin products table
  renderAdminProductsTable(adminProducts);
}

// ── Render Orders Table ──
function renderOrdersTable(orders) {
  const tbody = document.getElementById('ordersBody');
  if (!tbody) return;

  if (orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-4 text-muted">
          <i class="fas fa-inbox" style="font-size:2rem;display:block;margin-bottom:.5rem"></i>
          No orders yet
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = orders.map((order, idx) => {
    const status = order.status || 'Pending';
    return `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>
        <div style="font-weight:600">${order.customer.name}</div>
        <small class="text-muted">${order.customer.phone}</small>
      </td>
      <td>${order.items.map(i => `${i.name} x${i.qty}`).join('<br>')}</td>
      <td><small>${order.customer.address}</small></td>
      <td><strong>₹${order.total}</strong></td>
      <td><small>${order.date}</small></td>
      <td>
        <select class="form-select form-select-sm" style="min-width:130px;border-radius:8px;font-size:.82rem;font-weight:600;
          ${status==='Delivered'?'background:rgba(16,185,129,.1);color:#10b981;border-color:#10b981':''}
          ${status==='Shipped'?'background:rgba(59,130,246,.1);color:#3b82f6;border-color:#3b82f6':''}
          ${status==='Processing'?'background:rgba(245,158,11,.1);color:#d97706;border-color:#d97706':''}
          ${status==='Pending'?'background:rgba(239,68,68,.1);color:#ef4444;border-color:#ef4444':''}" 
          onchange="updateOrderStatus('${order.id}', this.value)">
          <option value="Pending" ${status==='Pending'?'selected':''}>⏳ Pending</option>
          <option value="Processing" ${status==='Processing'?'selected':''}>🔄 Processing</option>
          <option value="Shipped" ${status==='Shipped'?'selected':''}>🚚 Shipped</option>
          <option value="Delivered" ${status==='Delivered'?'selected':''}>✅ Delivered</option>
        </select>
      </td>
    </tr>
  `;
  }).join('');
}

// ── Update Order Status ──
function updateOrderStatus(orderId, newStatus) {
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    localStorage.setItem('orders', JSON.stringify(orders));
    adminToast(`Order ${orderId} → ${newStatus}`, 'success');
    renderOrdersTable(orders);
  }
}

// ── Render Admin Products Table ──
function renderAdminProductsTable(adminProducts) {
  const tbody = document.getElementById('adminProductsBody');
  if (!tbody) return;

  if (adminProducts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4 text-muted">
          <i class="fas fa-box-open" style="font-size:2rem;display:block;margin-bottom:.5rem"></i>
          No products added yet
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = adminProducts.map(p => `
    <tr>
      <td>
        <img src="${p.image}" alt="${p.name}" style="width:48px;height:48px;object-fit:contain;border-radius:8px;background:#f1f5f9;padding:2px"
             onerror="this.src='https://via.placeholder.com/48x48?text=Img'">
      </td>
      <td><strong>${p.name}</strong></td>
      <td>${p.category}</td>
      <td>₹${p.price}</td>
      <td>₹${p.oldPrice}</td>
      <td>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteAdminProduct(${p.id})" style="border-radius:8px">
          <i class="fas fa-trash-alt"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

// ── Add Product (Admin) ──
function handleAddProduct(e) {
  e.preventDefault();

  const name = document.getElementById('prodName').value.trim();
  const price = parseFloat(document.getElementById('prodPrice').value);
  const oldPrice = parseFloat(document.getElementById('prodOldPrice').value);
  const category = document.getElementById('prodCategory').value;
  const image = document.getElementById('prodImage').value.trim();
  const badge = document.getElementById('prodBadge').value.trim();

  if (!name || !price || !category) {
    adminToast('Please fill in all required fields', 'warning');
    return;
  }

  const adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];

  const newProduct = {
    id: Date.now(), // unique ID based on timestamp
    name,
    price,
    oldPrice: oldPrice || price,
    category,
    rating: 4.0,
    reviews: 0,
    image: image || `https://via.placeholder.com/400x400?text=${encodeURIComponent(name)}`,
    badge: badge || ''
  };

  adminProducts.push(newProduct);
  localStorage.setItem('adminProducts', JSON.stringify(adminProducts));

  // Reset form
  e.target.reset();
  adminToast(`"${name}" added successfully!`, 'success');
  renderAdminProductsTable(adminProducts);

  // Update product count stat
  const el = document.getElementById('statProducts');
  if (el) el.textContent = adminProducts.length;
}

// ── Delete Admin Product ──
function deleteAdminProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  let adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
  adminProducts = adminProducts.filter(p => p.id !== productId);
  localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
  renderAdminProductsTable(adminProducts);
  adminToast('Product deleted', 'success');
  const el = document.getElementById('statProducts');
  if (el) el.textContent = adminProducts.length;
}

// ── Admin Toast ──
function adminToast(message, type) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ── Tab Switching ──
function showTab(tab) {
  document.querySelectorAll('.admin-tab-content').forEach(c => c.style.display = 'none');
  document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).style.display = 'block';
  document.querySelector(`[onclick="showTab('${tab}')"]`).classList.add('active');
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Login page
  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleAdminLogin);
  }

  // Dashboard page
  if (document.getElementById('ordersBody')) {
    renderDashboard();
  }

  // Add product form
  const addProductForm = document.getElementById('addProductForm');
  if (addProductForm) {
    addProductForm.addEventListener('submit', handleAddProduct);
  }
});

// ── Shake animation ──
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);
