/**
 * ============================================
 * checkout.js — Checkout Form & Order Placement
 * Online Supermarket Website
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('checkoutForm');
  const orderSection = document.getElementById('orderSection');
  const successSection = document.getElementById('successSection');

  // Show order items summary on checkout
  renderCheckoutSummary();

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const address = document.getElementById('custAddress').value.trim();

      // Validation
      if (!name || !phone || !address) {
        showToast('Please fill in all fields');
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        showToast('Please enter a valid 10-digit phone number');
        return;
      }

      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
      }

      // Calculate totals
      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const delivery = subtotal > 500 ? 0 : 40;
      const total = subtotal + delivery;

      // Create order object
      const order = {
        id: 'ORD-' + Date.now(),
        customer: { name, phone, address },
        items: cart,
        subtotal,
        delivery,
        total,
        date: new Date().toLocaleString('en-IN'),
        status: 'Pending'
      };

      // Save order to LocalStorage
      const orders = JSON.parse(localStorage.getItem('orders')) || [];
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));

      // Clear cart
      localStorage.removeItem('cart');
      updateCartCounter();

      // Show success
      if (orderSection) orderSection.style.display = 'none';
      if (successSection) {
        successSection.style.display = 'block';
        document.getElementById('orderId').textContent = order.id;
        document.getElementById('orderTotal').textContent = `₹${order.total}`;
      }
    });
  }
});

// ── Render order summary on checkout page ──
function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItems');
  if (!container) return;

  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-muted text-center py-3">Your cart is empty</p>';
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal > 500 ? 0 : 40;
  const total = subtotal + delivery;

  container.innerHTML = `
    ${cart.map(item => `
      <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
        <div class="d-flex align-items-center gap-2">
          <img src="${item.image}" alt="${item.name}" style="width:40px;height:40px;object-fit:contain;border-radius:8px;background:#f1f5f9"
               onerror="this.src='https://via.placeholder.com/40x40?text=Img'">
          <div>
            <div style="font-weight:600;font-size:.9rem">${item.name}</div>
            <small class="text-muted">Qty: ${item.qty}</small>
          </div>
        </div>
        <strong>₹${item.price * item.qty}</strong>
      </div>
    `).join('')}
    <div class="summary-row pt-2"><span>Subtotal</span><span>₹${subtotal}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? 'FREE' : '₹' + delivery}</span></div>
    <div class="summary-row total"><span>Total</span><span>₹${total}</span></div>
  `;
}
