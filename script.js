
const PRODUCTS = [
  {
    
    
    
    id: 1,
    name: 'Disc Brake Pads - Front',
    description: 'Premium ceramic brake pads for front disc. Fits Hero, Honda, TVS, Bajaj models.',
    price: 349,
    rating: 4.5,
    category: 'Brakes',
    initial: 'BP',
    image:'images/product-1.webp'
  },
  {
    id: 2,
    name: 'Engine Oil 20W40 (1L)',
    description: 'Mineral engine oil for 100cc–150cc bikes. API SL, JASO MA2.',
    price: 299,
    rating: 4.2,
    category: 'Oils & Lubricants',
    initial: 'EO',
    image: 'images/product-2.webp'
  },
  {
    id: 3,
    name: 'Clutch Plate Set',
    description: 'Complete clutch plate set. Compatible with Activa, Dio, Jupiter, Access.',
    price: 599,
    rating: 4.7,
    category: 'Clutch',
    initial: 'CP',
    image: 'images/product-3.webp'
  },
  {
    id: 4,
    name: 'Rear View Mirror - Pair',
    description: 'Convex mirrors, left & right. Universal fit for most scooters and bikes.',
    price: 199,
    rating: 4.0,
    category: 'Accessories',
    initial: 'RV',
    image: 'images/product-4.jpg'
  },
  {
    id: 5,
    name: 'Drive Chain with Sprockets',
    description: 'O-ring chain with front and rear sprockets. 428 pitch, 124 links.',
    price: 899,
    rating: 4.6,
    category: 'Chain & Sprocket',
    initial: 'CH',
    image: 'images/bike part 1.webp'
  },
  {
    id: 6,
    name: 'Air Filter Element',
    description: 'Paper air filter for 100–150cc engines. Easy to replace.',
    price: 149,
    rating: 4.3,
    category: 'Filters',
    initial: 'AF',
    image: 'images/bike part 2.webp'
  },
  {
    id: 7,
    name: 'Oil Filter',
    description: 'Spin-on oil filter. Fits Honda CB Shine, Unicorn, etc.',
    price: 129,
    rating: 4.4,
    category: 'Filters',
    initial: 'OF',
    image: 'images/bike part 3.webp'
  },
  {
    id: 8,
    name: 'Spark Plug (Iridium)',
    description: 'Iridium spark plug. Longer life, better ignition.',
    price: 249,
    rating: 4.8,
    category: 'Electrical',
    initial: 'SP',
    image: 'images/hero-bike-spare-parts.png'
  },
  {
    id: 9,
    name: 'Brake Cable - Rear',
    description: 'Stainless steel inner, durable outer. Universal rear brake cable.',
    price: 179,
    rating: 4.1,
    category: 'Brakes',
    initial: 'BC',
    image: 'images/product-1.webp'
  },
  {
    id: 10,
    name: 'Headlight Bulb 35/35W',
    description: 'Halogen headlamp bulb. H4 type for most bikes.',
    price: 159,
    rating: 4.0,
    category: 'Electrical',
    initial: 'HL',
    image: 'images/product-2.webp'
  },
  {
    id: 11,
    name: 'Fork Oil Seal - Pair',
    description: 'Front fork oil seals. Reduces fork oil leakage.',
    price: 279,
    rating: 4.5,
    category: 'Suspension',
    initial: 'FS',
    image: 'images/product-3.webp'
  },
  {
    id: 12,
    name: 'Carburetor Gasket Kit',
    description: 'Complete gasket set for carburetor overhaul.',
    price: 189,
    rating: 4.2,
    category: 'Engine',
    initial: 'CG',
    image: 'images/product-4.jpg'
  },
];

// ========== Storage keys ==========
const STORAGE_KEYS = {
  USER: 'twowheeler_user',
  CART: 'twowheeler_cart',
};

// ========== Cart API ==========
function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
  updateCartCount();
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  setCart(cart);
}

function removeFromCart(productId) {
  setCart(getCart().filter((item) => item.productId !== productId));
}

function updateCartQuantity(productId, quantity) {
  if (quantity < 1) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find((item) => item.productId === productId);
  if (item) {
    item.quantity = quantity;
    setCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

// ========== Auth API ==========
function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
}

function loginUser(email, password) {
  const raw = localStorage.getItem(STORAGE_KEYS.USER);
  if (!raw) return null;
  const user = JSON.parse(raw);
  if (user.email === email && user.password === password) {
    return { name: user.name, email: user.email };
  }
  return null;
}

// ========== Format price (Indian Rupees) ==========
function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// ========== Star rating HTML ==========
function renderStarRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<div class="star-rating" aria-label="Rating: ' + rating + ' out of 5">';
  for (let i = 0; i < 5; i++) {
    const filled = i < full || (i === full && half);
    html += '<span class="star ' + (filled ? 'filled' : '') + '" aria-hidden="true">★</span>';
  }
  html += '</div>';
  return html;
}

// ========== Product card HTML ==========
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function productCardHTML(product, options = {}) {
  const { showAddToCart = true } = options;
  const priceStr = formatPrice(product.price);
  const stars = renderStarRating(product.rating);
  const addBtn = showAddToCart
    ? '<button class="btn btn-accent btn-sm add-to-cart" data-id="' +
      product.id +
      '" type="button">Add to cart</button>'
    : '';
  return (
    '<article class="product-card" data-id="' +
    product.id +
    '">' +
    '<div class="product-image">' +
    '<img src="' + product.image + '" alt="' + product.name + '">' +
    '</div>' +
    '<div class="product-body">' +
    '<h2 class="product-name">' +
    product.name +
    '</h2>' +
    '<p class="product-desc">' +
    product.description +
    '</p>' +
    '<p class="product-price">' +
    priceStr +
    '</p>' +
    stars +
    addBtn +
    '</div></article>'
  );
}

// ========== Render product grid ==========
function renderProductGrid(containerSelector, products, options = {}) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const list = Array.isArray(products) ? products : PRODUCTS;
  container.innerHTML = list.map((p) => productCardHTML(p, options)).join('');

  container.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', function () {
      const id = parseInt(this.dataset.id, 10);
      addToCart(id, 1);
      showToast('Added to cart', 'success');
    });
  });
}

// ========== Cart count in header ==========
function updateCartCount() {
  const els = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  els.forEach((el) => {
    el.textContent = count;
    el.style.visibility = count > 0 ? 'visible' : 'hidden';
  });
}

// ========== Toast ==========
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ========== Navigation active state ==========
function setActiveNav() {
  const path = window.location.pathname.replace(/^.*\//, '') || 'index.html';
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const linkPage = href.replace(/^.*\//, '');
    a.classList.toggle('active', linkPage === path || (path === '' && linkPage === 'index.html'));
  });
}

// ========== Products page: filter & search ==========
function initProductsPage() {
  const grid = document.getElementById('products-grid');
  const searchInput = document.getElementById('search-products');
  const categoryFilter = document.getElementById('filter-category');
  if (!grid) return;

  const categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))];
  if (categoryFilter) {
    categoryFilter.innerHTML = categories
      .map((c) => '<option value="' + (c === 'All' ? '' : c) + '">' + c + '</option>')
      .join('');
  }

  function filterAndRender() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const category = categoryFilter ? categoryFilter.value : '';
    const filtered = PRODUCTS.filter((p) => {
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchCategory = !category || p.category === category;
      return matchSearch && matchCategory;
    });
    renderProductGrid('#products-grid', filtered);
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterAndRender);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterAndRender);
  }
  filterAndRender();
}

// ========== Cart page: render items, quantity, total ==========
function initCartPage() {
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  const emptyEl = document.getElementById('cart-empty');
  if (!container) return;

  function renderCart() {
    const cart = getCart();
    if (cart.length === 0) {
      if (container) container.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
      if (summary) summary.style.display = 'none';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';
    if (summary) summary.style.display = 'block';

    let total = 0;
    const rows = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return '';
        const subtotal = product.price * item.quantity;
        total += subtotal;
        return (
          '<div class="cart-item" data-product-id="' +
          product.id +
          '">' +
          '<div class="cart-item-image">' +
          '<img src="' + product.image + '" alt="' + product.name + '">' +
          '</div>' +
          '<div class="cart-item-details">' +
          '<h3>' +
          product.name +
          '</h3>' +
          '<span class="price">' +
          formatPrice(product.price) +
          ' each</span>' +
          '</div>' +
          '<div class="quantity-controls">' +
          '<button type="button" class="qty-minus" aria-label="Decrease">−</button>' +
          '<span>' +
          item.quantity +
          '</span>' +
          '<button type="button" class="qty-plus" aria-label="Increase">+</button>' +
          '</div>' +
          '<button type="button" class="cart-item-remove" aria-label="Remove">×</button>' +
          '<div style="grid-column:1/-1;text-align:right;font-weight:600;">' +
          'Subtotal: ' +
          formatPrice(subtotal) +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    container.innerHTML = rows;

    container.querySelectorAll('.qty-minus').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = parseInt(this.closest('.cart-item').dataset.productId, 10);
        const item = cart.find((i) => i.productId === id);
        if (item) updateCartQuantity(id, item.quantity - 1);
        renderCart();
        showToast('Cart updated', 'success');
      });
    });
    container.querySelectorAll('.qty-plus').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = parseInt(this.closest('.cart-item').dataset.productId, 10);
        const item = cart.find((i) => i.productId === id);
        if (item) updateCartQuantity(id, item.quantity + 1);
        renderCart();
        showToast('Cart updated', 'success');
      });
    });
    container.querySelectorAll('.cart-item-remove').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = parseInt(this.closest('.cart-item').dataset.productId, 10);
        removeFromCart(id);
        renderCart();
        showToast('Item removed from cart', 'success');
      });
    });

    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = formatPrice(total);
  }

  renderCart();
}

// ========== Init: cart count + nav + page-specific ==========
function initShared() {
  updateCartCount();
  setActiveNav();

  if (document.getElementById('featured-products')) {
    renderProductGrid('#featured-products', PRODUCTS.slice(0, 6));
  }
  if (document.getElementById('products-grid') && document.getElementById('search-products')) {
    initProductsPage();
  }
  if (document.getElementById('cart-items')) {
    initCartPage();
  }
}

// Run when DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShared);
} else {
  initShared();
}
