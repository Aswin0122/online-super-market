/**
 * ============================================
 * cart.js — Shopping Cart Logic with LocalStorage
 * Online Supermarket Website
 * ============================================
 */

// ── Get Cart from LocalStorage ──
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

// ── Save Cart to LocalStorage ──
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ── Render Cart Table ──
function renderCart() {
  const cart = getCart();
  const tbody = document.getElementById('cartBody');
  const emptyState = document.getElementById('emptyCart');
  const cartContent = document.getElementById('cartContent');

  if (!tbody) return;

  if (cart.length === 0) {
    if (cartContent) cartContent.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (cartContent) cartContent.style.display = 'block';
  if (emptyState) emptyState.style.display = 'none';

  tbody.innerHTML = cart.map((item, index) => `
    <tr>
      <td>
        <img src="${item.image}" alt="${item.name}" class="cart-img"
             onerror="this.src='https://via.placeholder.com/64x64?text=Img'">
      </td>
      <td>
        <strong>${item.name}</strong>
        <br><small class="text-muted">${item.category}</small>
      </td>
      <td>₹${item.price}</td>
      <td>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span style="min-width:24px;text-align:center;font-weight:600">${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </td>
      <td><strong>₹${item.price * item.qty}</strong></td>
      <td>
        <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove">
          <i class="fas fa-trash-alt"></i>
        </button>
      </td>
    </tr>
  `).join('');

  updateSummary(cart);
}

// ── Update Order Summary ──
function updateSummary(cart) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal > 500 ? 0 : 40;
  const total = subtotal + delivery;

  const el = id => document.getElementById(id);
  if (el('subtotal')) el('subtotal').textContent = `₹${subtotal}`;
  if (el('delivery')) el('delivery').textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
  if (el('totalPrice')) el('totalPrice').textContent = `₹${total}`;
  if (el('itemCount')) el('itemCount').textContent = `${cart.reduce((s, i) => s + i.qty, 0)} items`;
}

// ── Change Quantity ──
function changeQty(productId, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart(cart);
  renderCart();
  updateCartCounter();
}

// ── Remove Item ──
function removeItem(productId) {
  let cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
  updateCartCounter();
  showToast('Item removed from cart');
}

// ── Clear Cart ──
function clearCart() {
  if (confirm('Are you sure you want to clear your cart?')) {
    localStorage.removeItem('cart');
    renderCart();
    updateCartCounter();
    showToast('Cart cleared!');
  }
}

// ── Initialize Cart Page ──
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});
