/**
 * ============================================
 * products.js — Product Data, Rendering, Search & Filter
 * Online Supermarket Website
 * ============================================
 */

// ── Default Product Data (15+ sample products) ──
const defaultProducts = [
  {
    id: 1,
    name: "Premium Basmati Rice",
    price: 320,
    oldPrice: 399,
    category: "Grocery",
    rating: 4.5,
    reviews: 128,
    image: "images/products/rice.png",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Refined White Sugar",
    price: 48,
    oldPrice: 55,
    category: "Grocery",
    rating: 4.2,
    reviews: 89,
    image: "images/products/sugar.png",
    badge: ""
  },
  {
    id: 3,
    name: "Fresh Full Cream Milk",
    price: 65,
    oldPrice: 72,
    category: "Grocery",
    rating: 4.7,
    reviews: 215,
    image: "images/products/milk.png",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Fresh Mixed Vegetables",
    price: 120,
    oldPrice: 150,
    category: "Vegetables",
    rating: 4.4,
    reviews: 97,
    image: "images/products/vegetables.png",
    badge: "Fresh"
  },
  {
    id: 5,
    name: "Seasonal Fresh Fruits",
    price: 199,
    oldPrice: 249,
    category: "Fruits",
    rating: 4.6,
    reviews: 143,
    image: "images/products/fruits.png",
    badge: ""
  },
  {
    id: 6,
    name: "Sunflower Cooking Oil",
    price: 180,
    oldPrice: 210,
    category: "Grocery",
    rating: 4.3,
    reviews: 76,
    image: "images/products/cooking-oil.png",
    badge: ""
  },
  {
    id: 7,
    name: "Cream Filled Biscuits",
    price: 35,
    oldPrice: 45,
    category: "Snacks",
    rating: 4.1,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 8,
    name: "Classic Potato Chips",
    price: 30,
    oldPrice: 40,
    category: "Snacks",
    rating: 4.0,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop",
    badge: ""
  },
  {
    id: 9,
    name: "Chilled Cola Drink",
    price: 45,
    oldPrice: 50,
    category: "Drinks",
    rating: 4.3,
    reviews: 267,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop",
    badge: "Popular"
  },
  {
    id: 10,
    name: "Green Spinach Leaves",
    price: 40,
    oldPrice: 50,
    category: "Vegetables",
    rating: 4.5,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",
    badge: "Fresh"
  },
  {
    id: 11,
    name: "Organic Honey Jar",
    price: 299,
    oldPrice: 350,
    category: "Grocery",
    rating: 4.8,
    reviews: 191,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop",
    badge: "Premium"
  },
  {
    id: 12,
    name: "Orange Juice Pack",
    price: 85,
    oldPrice: 99,
    category: "Drinks",
    rating: 4.4,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",
    badge: ""
  },
  {
    id: 13,
    name: "Ripe Yellow Bananas",
    price: 55,
    oldPrice: 65,
    category: "Fruits",
    rating: 4.6,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
    badge: "Fresh"
  },
  {
    id: 14,
    name: "Whole Wheat Bread",
    price: 42,
    oldPrice: 50,
    category: "Grocery",
    rating: 4.3,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    badge: ""
  },
  {
    id: 15,
    name: "Dark Chocolate Bar",
    price: 99,
    oldPrice: 120,
    category: "Snacks",
    rating: 4.7,
    reviews: 246,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop",
    badge: "Best Seller"
  },
  {
    id: 16,
    name: "Fresh Red Tomatoes",
    price: 35,
    oldPrice: 45,
    category: "Vegetables",
    rating: 4.2,
    reviews: 82,
    image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop",
    badge: ""
  },
  {
    id: 17,
    name: "Mineral Water Bottle",
    price: 20,
    oldPrice: 25,
    category: "Drinks",
    rating: 4.1,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=400&fit=crop",
    badge: ""
  },
  {
    id: 18,
    name: "Roasted Cashew Nuts",
    price: 250,
    oldPrice: 299,
    category: "Snacks",
    rating: 4.8,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop",
    badge: "Premium"
  }
];

// ── Merge default products with admin-added products from LocalStorage ──
function getAllProducts() {
  const adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
  return [...defaultProducts, ...adminProducts];
}
let products = getAllProducts();

// ── Render Star Rating ──
function renderStars(rating) {
  let stars = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
  if (half) stars += '<i class="fas fa-star-half-alt"></i>';
  const empty = 5 - full - (half ? 1 : 0);
  for (let i = 0; i < empty; i++) stars += '<i class="far fa-star"></i>';
  return stars;
}

// ── Render a Single Product Card ──
function productCardHTML(product) {
  const badgeClass = product.badge === 'New' || product.badge === 'Fresh' || product.badge === 'Premium' ? 'new' : '';
  return `
    <div class="col-lg-3 col-md-4 col-sm-6 mb-4 product-item fade-in" data-category="${product.category}">
      <div class="product-card">
        <div class="card-img-wrap">
          ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/300x300?text=${encodeURIComponent(product.name)}'">
        </div>
        <div class="card-body">
          <div class="product-category">${product.category}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-rating">
            ${renderStars(product.rating)}
            <span class="text-muted ms-1">(${product.reviews})</span>
          </div>
          <div class="product-price">
            ₹${product.price}
            <span class="old-price">₹${product.oldPrice}</span>
          </div>
          <button class="btn btn-add-cart" onclick="addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

// ── Render Products Grid ──
function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="fas fa-search" style="font-size:3rem;color:var(--gray-300)"></i>
        <h5 class="mt-3" style="color:var(--dark)">No products found</h5>
        <p style="color:var(--gray-500)">Try a different search or category.</p>
      </div>`;
    return;
  }
  container.innerHTML = list.map(p => productCardHTML(p)).join('');
  // Trigger fade-in animations
  setTimeout(() => {
    container.querySelectorAll('.fade-in').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 50);
}

// ── Search Products ──
function setupSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    const activeFilter = document.querySelector('.filter-btn.active');
    const category = activeFilter ? activeFilter.dataset.category : 'All';
    let filtered = getAllProducts();
    if (category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }
    if (q) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    renderProducts(filtered, 'productsGrid');
  });
}

// ── Category Filter ──
function setupFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.category;
      const searchInput = document.getElementById('searchInput');
      const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
      let filtered = getAllProducts();
      if (category !== 'All') {
        filtered = filtered.filter(p => p.category === category);
      }
      if (q) {
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
        );
      }
      renderProducts(filtered, 'productsGrid');
    });
  });
}

// ── Add to Cart ──
function addToCart(productId) {
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCounter();
  showToast(`${product.name} added to cart!`);
}

// ── Update Cart Counter (Badge) ──
function updateCartCounter() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = total;
    badge.classList.toggle('show', total > 0);
  });
}

// ── Toast Notification ──
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ── Scroll Animations ──
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ── Navbar scroll effect ──
function initNavbarScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── Loading Screen ──
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 500);
    }, 600);
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Refresh merged product list
  products = getAllProducts();

  hideLoader();
  updateCartCounter();
  updateUserNav();
  initNavbarScroll();
  initScrollAnimations();
  setupSearch();
  setupFilter();

  // Render homepage featured products (first 8)
  if (document.getElementById('featuredProducts')) {
    renderProducts(products.slice(0, 8), 'featuredProducts');
  }

  // Render all products on products page
  if (document.getElementById('productsGrid')) {
    renderProducts(products, 'productsGrid');
  }
});

// ── Update User Nav (show name if logged in) ──
function updateUserNav() {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  document.querySelectorAll('.user-nav-link').forEach(link => {
    if (user) {
      link.href = 'user-dashboard.html';
      link.innerHTML = '<i class="fas fa-user-circle me-1"></i>' + user.name.split(' ')[0];
    } else {
      link.href = 'user-login.html';
      link.innerHTML = '<i class="fas fa-user me-1"></i>Login';
    }
  });
}
