const STORAGE_KEYS = {
  MENU: 'kanyummy_menu_v1',
  USERS: 'kanyummy_users_v1',
  ORDERS: 'kanyummy_orders_v1',
  SESSION: 'kanyummy_session_v1',
  CART: 'kanyummy_cart_v1'
};

const DELIVERY_FEE = 45.00;
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80';

const DEFAULT_MENU = [
  {
    id: 'FOOD-1',
    name: 'Classic Chicken Adobo Bowl',
    category: 'Rice Meals',
    price: 125.00,
    stock: 20,
    featured: true,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    description: 'Tender chicken braised in savory soy sauce, vinegar, garlic, and peppercorns served over steamed white rice.'
  },
  {
    id: 'FOOD-2',
    name: 'Crispy Pork Sisig with Egg',
    category: 'Rice Meals',
    price: 145.00,
    stock: 15,
    featured: true,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    description: 'Sizzling chopped crispy pork tossed with onions, chili, calamansi, and topped with a sunny-side-up egg.'
  },
  {
    id: 'FOOD-3',
    name: '1-Pc Crispy Fried Chicken Meal',
    category: 'Rice Meals',
    price: 115.00,
    stock: 25,
    featured: false,
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80',
    description: 'Golden crunchy fried chicken thigh served with garlic rice and rich homemade gravy.'
  },
  {
    id: 'FOOD-4',
    name: 'Kanyummy Double Cheeseburger',
    category: 'Burgers & Pizza',
    price: 159.00,
    stock: 18,
    featured: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    description: 'Two juicy grilled beef patties layered with melted cheddar cheese, fresh lettuce, tomato, and house sauce.'
  },
  {
    id: 'FOOD-5',
    name: 'Cheesy Pepperoni Pizza (9-inch)',
    category: 'Burgers & Pizza',
    price: 220.00,
    stock: 12,
    featured: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    description: 'Hand-tossed crust loaded with tangy tomato sauce, mozzarella cheese, and crispy pepperoni slices.'
  },
  {
    id: 'FOOD-6',
    name: 'Pancit Canton Guisado',
    category: 'Snacks & Sides',
    price: 95.00,
    stock: 22,
    featured: false,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    description: 'Stir-fried egg noodles with crisp vegetables, sliced chicken, shrimp, and fresh calamansi on the side.'
  },
  {
    id: 'FOOD-7',
    name: 'Loaded Cheesy French Fries',
    category: 'Snacks & Sides',
    price: 85.00,
    stock: 30,
    featured: false,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy golden potato fries drizzled with warm cheddar cheese sauce and bacon bits.'
  },
  {
    id: 'FOOD-8',
    name: 'Iced Caramel Macchiato',
    category: 'Drinks & Desserts',
    price: 89.00,
    stock: 25,
    featured: false,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    description: 'Chilled espresso poured over cold milk and ice, finished with sweet caramel drizzle.'
  },
  {
    id: 'FOOD-9',
    name: 'Chocolate Fudge Brownie',
    category: 'Drinks & Desserts',
    price: 65.00,
    stock: 16,
    featured: false,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    description: 'Rich, chewy dark chocolate brownie baked fresh daily.'
  }
];

const DEFAULT_USERS = [
  {
    id: 'USR-ADMIN',
    role: 'admin',
    name: 'Kanyummy Store Admin',
    email: 'admin@kanyummy.com',
    password: 'admin123',
    phone: '09170000001',
    address: 'Kanyummy Main Kitchen, Manila'
  },
  {
    id: 'USR-CUST1',
    role: 'customer',
    name: 'Juan Dela Cruz',
    email: 'customer@kanyummy.com',
    password: 'customer123',
    phone: '09171234567',
    address: '123 Mabini St., Sampaloc, Manila'
  }
];

const DEFAULT_ORDERS = [
  {
    refNo: 'KNY-2026-1001',
    userId: 'USR-CUST1',
    customerName: 'Juan Dela Cruz',
    customerPhone: '09171234567',
    customerAddress: '123 Mabini St., Sampaloc, Manila',
    paymentMethod: 'Cash on Delivery (COD)',
    notes: 'Ring doorbell upon arrival',
    items: [
      { id: 'FOOD-1', name: 'Classic Chicken Adobo Bowl', price: 125.00, qty: 2 },
      { id: 'FOOD-8', name: 'Iced Caramel Macchiato', price: 89.00, qty: 1 }
    ],
    subtotal: 339.00,
    deliveryFee: 45.00,
    total: 384.00,
    status: 'Delivered',
    createdAt: '2026-05-10 12:15 PM'
  },
  {
    refNo: 'KNY-2026-1002',
    userId: 'USR-CUST1',
    customerName: 'Juan Dela Cruz',
    customerPhone: '09171234567',
    customerAddress: '123 Mabini St., Sampaloc, Manila',
    paymentMethod: 'GCash (Simulated)',
    notes: 'Extra hot sauce please',
    items: [
      { id: 'FOOD-4', name: 'Kanyummy Double Cheeseburger', price: 159.00, qty: 1 },
      { id: 'FOOD-7', name: 'Loaded Cheesy French Fries', price: 85.00, qty: 1 }
    ],
    subtotal: 244.00,
    deliveryFee: 45.00,
    total: 289.00,
    status: 'Pending',
    createdAt: '2026-05-12 06:30 PM'
  }
];

/* ==================== STORAGE HELPERS ==================== */
function getStorageData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function setStorageData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

function getCart() {
  return getStorageData(STORAGE_KEYS.CART, []);
}

function saveCart(cart) {
  setStorageData(STORAGE_KEYS.CART, cart);
  updateCartBadges();
}

function formatPeso(amount) {
  return '₱' + Number(amount).toFixed(2);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ==================== NAVIGATION ==================== */
function showSection(sectionId) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  const targetSec = document.getElementById('sec-' + sectionId);
  if (targetSec) targetSec.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === sectionId);
  });

  if (sectionId === 'home') renderFeaturedMenu();
  if (sectionId === 'menu') renderMenu();
  if (sectionId === 'checkout') {
    renderCart();
    prefillCheckoutForm();
  }
  if (sectionId === 'records') renderRecordsPage();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==================== AUTHENTICATION (CUSTOMER & ADMIN) ==================== */
let activeAuthMode = 'customer';

function updateAuthHeader() {
  const user = getCurrentUser();
  const area = document.getElementById('authHeaderArea');

  if (!user) {
    area.innerHTML = `
      <button class="btn btn-primary btn-sm" onclick="openAuthModal('customer')">Log In</button>
      <button class="btn btn-secondary btn-sm" onclick="openAuthModal('register')">Register</button>
    `;
  } else {
    const roleLabel = user.role === 'admin' ? 'ADMIN' : 'CUSTOMER';
    area.innerHTML = `
      <span class="user-badge">${roleLabel}: ${user.name}</span>
      <button class="btn btn-secondary btn-sm" onclick="handleLogout()">Log Out</button>
    `;
  }
}

function openAuthModal(tab = 'customer') {
  document.getElementById('authModal').classList.add('open');
  switchAuthTab(tab);
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('open');
  document.getElementById('loginError').textContent = '';
  document.getElementById('registerError').textContent = '';
}

function switchAuthTab(tab) {
  activeAuthMode = tab;
  document.getElementById('tabCustomerLogin').classList.toggle('active', tab === 'customer');
  document.getElementById('tabAdminLogin').classList.toggle('active', tab === 'admin');
  document.getElementById('tabRegister').classList.toggle('active', tab === 'register');

  const loginForm = document.getElementById('loginForm');
  const regForm = document.getElementById('registerForm');
  const title = document.getElementById('authModalTitle');

  document.getElementById('loginError').textContent = '';
  document.getElementById('registerError').textContent = '';

  if (tab === 'register') {
    loginForm.classList.add('hidden');
    regForm.classList.remove('hidden');
    title.textContent = 'Create Customer Account';
  } else {
    regForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    title.textContent = tab === 'admin' ? 'Admin Portal Log In' : 'Customer Log In';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
  }
}

function quickFillDemo() {
  if (activeAuthMode === 'admin') {
    document.getElementById('loginEmail').value = 'admin@kanyummy.com';
    document.getElementById('loginPassword').value = 'admin123';
  } else {
    document.getElementById('loginEmail').value = 'customer@kanyummy.com';
    document.getElementById('loginPassword').value = 'customer123';
  }
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const errBox = document.getElementById('loginError');

  const users = getStorageData(STORAGE_KEYS.USERS, DEFAULT_USERS);
  const found = users.find(u => u.email.toLowerCase() === email && u.password === password);

  if (!found) {
    errBox.textContent = 'Invalid email or password. Try clicking "Fill Demo Credentials".';
    return;
  }

  if (activeAuthMode === 'admin' && found.role !== 'admin') {
    errBox.textContent = 'This account does not have Admin privileges. Switch to Customer Login.';
    return;
  }

  if (activeAuthMode === 'customer' && found.role === 'admin') {
    errBox.textContent = 'Admin account detected. Please switch to the Admin Login tab.';
    return;
  }

  setCurrentUser(found);
  updateAuthHeader();
  closeAuthModal();
  showToast(`Welcome back, ${found.name}!`);

  if (found.role === 'admin') {
    showSection('records');
  } else {
    renderRecordsPage();
    prefillCheckoutForm();
  }
}

function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone = document.getElementById('regPhone').value.trim();
  const address = document.getElementById('regAddress').value.trim();
  const password = document.getElementById('regPassword').value;
  const errBox = document.getElementById('registerError');

  if (name.length < 2) {
    errBox.textContent = 'Please enter your full name.';
    return;
  }
  if (!/^09\d{9}$/.test(phone)) {
    errBox.textContent = 'Enter a valid 11-digit Philippine mobile number starting with 09.';
    return;
  }
  if (password.length < 6) {
    errBox.textContent = 'Password must be at least 6 characters long.';
    return;
  }

  const users = getStorageData(STORAGE_KEYS.USERS, DEFAULT_USERS);
  if (users.some(u => u.email.toLowerCase() === email)) {
    errBox.textContent = 'This email is already registered.';
    return;
  }

  const newUser = {
    id: 'USR-' + Date.now(),
    role: 'customer',
    name,
    email,
    phone,
    address,
    password
  };

  users.push(newUser);
  setStorageData(STORAGE_KEYS.USERS, users);
  setCurrentUser(newUser);
  updateAuthHeader();
  closeAuthModal();
  showToast(`Account created! Welcome to Kanyummy, ${name}.`);
  prefillCheckoutForm();
}

function handleLogout() {
  setCurrentUser(null);
  updateAuthHeader();
  showToast('You have been logged out.');
  renderRecordsPage();
}

/* ==================== MENU DISPLAY & CART LOGIC ==================== */
function createFoodCardHTML(item) {
  const outOfStock = item.stock <= 0;
  return `
    <article class="food-card">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMAGE}'" />
      <div class="food-body">
        <div class="food-category">${item.category}</div>
        <h3 class="food-title">${item.name}</h3>
        <p class="food-desc">${item.description}</p>
        <div class="food-footer">
          <div>
            <span class="food-price">${formatPeso(item.price)}</span>
            <span class="stock-text ${outOfStock ? 'stock-out' : ''}">
              ${outOfStock ? 'Out of Stock' : `Available: ${item.stock}`}
            </span>
          </div>
          <button class="btn btn-primary btn-sm" ${outOfStock ? 'disabled' : ''} onclick="addToCart('${item.id}')">
            ${outOfStock ? 'Sold Out' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedMenu() {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const featured = menu.filter(item => item.featured).slice(0, 4);
  const grid = document.getElementById('featuredMenuGrid');
  grid.innerHTML = featured.map(createFoodCardHTML).join('');
}

function renderMenu() {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const search = document.getElementById('menuSearchInput').value.trim().toLowerCase();
  const category = document.getElementById('menuCategoryFilter').value;

  const filtered = menu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search) || item.description.toLowerCase().includes(search);
    const matchesCat = category === 'All' || item.category === category;
    return matchesSearch && matchesCat;
  });

  const grid = document.getElementById('fullMenuGrid');
  if (filtered.length === 0) {
    grid.innerHTML = '<p>No dishes match your search. Try another keyword or category.</p>';
    return;
  }
  grid.innerHTML = filtered.map(createFoodCardHTML).join('');
}

function updateCartBadges() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('navCartCount').textContent = count;
  document.getElementById('menuCartCount').textContent = count;
}

function addToCart(foodId) {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const food = menu.find(f => f.id === foodId);
  if (!food || food.stock <= 0) {
    showToast('Sorry, this item is currently out of stock.');
    return;
  }

  const cart = getCart();
  const existing = cart.find(c => c.id === foodId);

  if (existing) {
    if (existing.qty + 1 > food.stock) {
      showToast(`Only ${food.stock} serving(s) of ${food.name} available.`);
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ id: food.id, qty: 1 });
  }

  saveCart(cart);
  showToast(`Added "${food.name}" to cart!`);
}

function updateCartQty(foodId, change) {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const food = menu.find(f => f.id === foodId);
  let cart = getCart();
  const index = cart.findIndex(c => c.id === foodId);

  if (index === -1) return;

  const newQty = cart[index].qty + change;
  if (newQty <= 0) {
    cart.splice(index, 1);
  } else if (food && newQty > food.stock) {
    showToast(`Maximum available stock is ${food.stock}.`);
    return;
  } else {
    cart[index].qty = newQty;
  }

  saveCart(cart);
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
  showToast('Cart cleared.');
}

function renderCart() {
  const cart = getCart();
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const container = document.getElementById('cartItemsContainer');

  if (cart.length === 0) {
    container.innerHTML = '<p style="color:#666; padding:12px 0;">Your cart is empty. Browse the Menu to add delicious meals!</p>';
    document.getElementById('cartSubtotal').textContent = formatPeso(0);
    document.getElementById('cartDeliveryFee').textContent = formatPeso(0);
    document.getElementById('cartTotal').textContent = formatPeso(0);
    return;
  }

  let subtotal = 0;
  let html = '';

  cart.forEach(entry => {
    const item = menu.find(m => m.id === entry.id);
    if (!item) return;
    const itemTotal = item.price * entry.qty;
    subtotal += itemTotal;

    html += `
      <div class="cart-item">
        <div class="cart-item-info">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMAGE}'" />
          <div>
            <strong>${item.name}</strong><br />
            <span style="font-size:0.88rem; color:#555;">${formatPeso(item.price)} each</span>
          </div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
          <span><strong>${entry.qty}</strong></span>
          <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
        </div>
        <div style="min-width:75px; text-align:right; font-weight:bold;">
          ${formatPeso(itemTotal)}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  const total = subtotal + DELIVERY_FEE;
  document.getElementById('cartSubtotal').textContent = formatPeso(subtotal);
  document.getElementById('cartDeliveryFee').textContent = formatPeso(DELIVERY_FEE);
  document.getElementById('cartTotal').textContent = formatPeso(total);
}

function prefillCheckoutForm() {
  const user = getCurrentUser();
  if (user && user.role === 'customer') {
    if (!document.getElementById('custName').value) document.getElementById('custName').value = user.name || '';
    if (!document.getElementById('custPhone').value) document.getElementById('custPhone').value = user.phone || '';
    if (!document.getElementById('custAddress').value) document.getElementById('custAddress').value = user.address || '';
  }
}

/* ==================== CHECKOUT & ORDER SUBMISSION ==================== */
function handleOrderSubmit(event) {
  event.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    showToast('Cannot place an empty order. Please add food items first!');
    return;
  }

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const payment = document.getElementById('paymentMethod').value;
  const notes = document.getElementById('orderNotes').value.trim();

  // Clear previous errors
  document.getElementById('errCustName').textContent = '';
  document.getElementById('errCustPhone').textContent = '';
  document.getElementById('errCustAddress').textContent = '';
  document.getElementById('errPaymentMethod').textContent = '';

  let isValid = true;

  if (name.length < 2) {
    document.getElementById('errCustName').textContent = 'Please enter your full name (at least 2 characters).';
    isValid = false;
  }
  if (!/^09\d{9}$/.test(phone)) {
    document.getElementById('errCustPhone').textContent = 'Enter a valid 11-digit mobile number (e.g., 09171234567).';
    isValid = false;
  }
  if (address.length < 8) {
    document.getElementById('errCustAddress').textContent = 'Please provide a complete delivery address.';
    isValid = false;
  }
  if (!payment) {
    document.getElementById('errPaymentMethod').textContent = 'Please select a payment method.';
    isValid = false;
  }

  if (!isValid) return;

  // Validate stock & deduct quantities
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const orderedItems = [];
  let subtotal = 0;

  for (const entry of cart) {
    const dish = menu.find(m => m.id === entry.id);
    if (!dish || dish.stock < entry.qty) {
      showToast(`Insufficient stock for ${dish ? dish.name : 'an item'}. Please update your cart.`);
      return;
    }
    dish.stock -= entry.qty;
    subtotal += dish.price * entry.qty;
    orderedItems.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      qty: entry.qty
    });
  }

  setStorageData(STORAGE_KEYS.MENU, menu);

  const currentUser = getCurrentUser();
  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const refNo = 'KNY-2026-' + Math.floor(1000 + Math.random() * 9000);
  const nowStr = new Date().toLocaleString('en-PH', {
    year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit'
  });

  const newOrder = {
    refNo,
    userId: currentUser ? currentUser.id : 'GUEST',
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    paymentMethod: payment,
    notes: notes || 'None',
    items: orderedItems,
    subtotal,
    deliveryFee: DELIVERY_FEE,
    total: subtotal + DELIVERY_FEE,
    status: 'Pending',
    createdAt: nowStr
  };

  orders.unshift(newOrder);
  setStorageData(STORAGE_KEYS.ORDERS, orders);

  // Clear cart & reset form
  saveCart([]);
  document.getElementById('checkoutForm').reset();

  renderConfirmationReceipt(newOrder);
  showSection('confirmation');
  showToast('Order placed successfully!');
}

function renderConfirmationReceipt(order) {
  const itemsHtml = order.items.map(i => `
    <div class="summary-row">
      <span>${i.qty}x ${i.name}</span>
      <span>${formatPeso(i.price * i.qty)}</span>
    </div>
  `).join('');

  document.getElementById('confirmationContent').innerHTML = `
    <div class="receipt-header">
      <h2>Order Confirmed!</h2>
      <p>Thank you for ordering from <strong>Kanyummy</strong>.</p>
      <div class="ref-badge">Reference No: ${order.refNo}</div>
    </div>

    <p><strong>Status:</strong> <span class="status-pill status-${order.status.split(' ')[0]}">${order.status}</span></p>
    <p><strong>Date &amp; Time:</strong> ${order.createdAt}</p>
    <p><strong>Customer:</strong> ${order.customerName} (${order.customerPhone})</p>
    <p><strong>Delivery Address:</strong> ${order.customerAddress}</p>
    <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
    <p><strong>Notes:</strong> ${order.notes}</p>

    <div class="summary-box">
      <h4 style="margin-bottom:8px;">Order Breakdown</h4>
      ${itemsHtml}
      <hr style="margin:8px 0; border:none; border-top:1px solid #ffcc80;" />
      <div class="summary-row"><span>Subtotal:</span><span>${formatPeso(order.subtotal)}</span></div>
      <div class="summary-row"><span>Delivery Fee:</span><span>${formatPeso(order.deliveryFee)}</span></div>
      <div class="summary-row total"><span>Total Paid:</span><span>${formatPeso(order.total)}</span></div>
    </div>

    <div style="margin-top:18px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="showSection('records')">View in Saved Orders</button>
      <button class="btn btn-secondary" onclick="showSection('menu')">Order Again</button>
    </div>
  `;
}

/* ==================== RECORDS & ADMIN MANAGEMENT ==================== */
function renderRecordsPage() {
  const user = getCurrentUser();
  const banner = document.getElementById('roleNoticeBanner');
  const adminPanel = document.getElementById('adminMenuPanel');
  const heading = document.getElementById('recordsSectionHeading');

  if (user && user.role === 'admin') {
    heading.textContent = 'Admin Dashboard: Orders & Menu Management';
    banner.innerHTML = `
      <strong>Logged in as Admin (${user.name}):</strong> You have full access to update order statuses, delete records, and add/edit/delete menu dishes.
    `;
    adminPanel.classList.remove('hidden');
    renderAdminMenuTable();
  } else if (user && user.role === 'customer') {
    heading.textContent = 'My Saved Orders';
    banner.innerHTML = `
      <strong>Logged in as Customer (${user.name}):</strong> Showing your saved orders. You can edit delivery info or cancel an order while it is still <em>Pending</em>.
    `;
    adminPanel.classList.add('hidden');
  } else {
    heading.textContent = 'Order Records & Tracking';
    banner.innerHTML = `
      <strong>Browsing as Guest:</strong> All orders saved in this browser are displayed below. <a href="#" onclick="openAuthModal('customer'); return false;" style="color:#e65100; text-decoration:underline;">Log in as Customer or Admin</a> for role-specific controls.
    `;
    adminPanel.classList.add('hidden');
  }

  renderOrdersTable();
}

function renderOrdersTable() {
  const user = getCurrentUser();
  let orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);

  if (user && user.role === 'customer') {
    orders = orders.filter(o => o.userId === user.id || o.customerName.toLowerCase() === user.name.toLowerCase());
  }

  const search = document.getElementById('orderSearchInput').value.trim().toLowerCase();
  const statusFilter = document.getElementById('orderStatusFilter').value;

  const filtered = orders.filter(o => {
    const matchText = o.refNo.toLowerCase().includes(search) || o.customerName.toLowerCase().includes(search);
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchText && matchStatus;
  });

  const tbody = document.getElementById('ordersTableBody');
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:18px;">No matching order records found.</td></tr>';
    return;
  }

  const isAdmin = user && user.role === 'admin';

  tbody.innerHTML = filtered.map(order => {
    const itemsSummary = order.items.map(i => `${i.qty}x ${i.name}`).join(', ');
    const statusClass = 'status-' + order.status.split(' ')[0];

    let actionButtons = `<button class="btn btn-secondary btn-sm" onclick="viewOrderDetails('${order.refNo}')">View</button> `;

    if (isAdmin) {
      actionButtons += `
        <select onchange="adminUpdateOrderStatus('${order.refNo}', this.value)" style="padding:4px; font-size:0.82rem; border-radius:4px;">
          <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Preparing" ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
          <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
          <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
        <button class="btn btn-danger btn-sm" onclick="deleteOrderRecord('${order.refNo}')">Delete</button>
      `;
    } else if (order.status === 'Pending') {
      actionButtons += `
        <button class="btn btn-primary btn-sm" onclick="openEditOrderModal('${order.refNo}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="cancelCustomerOrder('${order.refNo}')">Cancel</button>
      `;
    }

    return `
      <tr>
        <td><strong>${order.refNo}</strong></td>
        <td>${order.createdAt}</td>
        <td>${order.customerName}<br><small style="color:#666;">${order.customerPhone}</small></td>
        <td>${itemsSummary}</td>
        <td><strong>${formatPeso(order.total)}</strong></td>
        <td><span class="status-pill ${statusClass}">${order.status}</span></td>
        <td style="white-space:nowrap;">${actionButtons}</td>
      </tr>
    `;
  }).join('');
}

function viewOrderDetails(refNo) {
  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const order = orders.find(o => o.refNo === refNo);
  if (!order) return;

  document.getElementById('orderModalTitle').textContent = `Order Summary (${order.refNo})`;
  const itemsList = order.items.map(i => `<li>${i.qty}x ${i.name} — ${formatPeso(i.price * i.qty)}</li>`).join('');

  document.getElementById('orderModalBody').innerHTML = `
    <p><strong>Status:</strong> ${order.status}</p>
    <p><strong>Date:</strong> ${order.createdAt}</p>
    <p><strong>Customer:</strong> ${order.customerName}</p>
    <p><strong>Contact:</strong> ${order.customerPhone}</p>
    <p><strong>Address:</strong> ${order.customerAddress}</p>
    <p><strong>Payment:</strong> ${order.paymentMethod}</p>
    <p><strong>Notes:</strong> ${order.notes}</p>
    <hr style="margin:10px 0;" />
    <p><strong>Items Ordered:</strong></p>
    <ul style="margin-left:20px; margin-bottom:10px;">${itemsList}</ul>
    <p><strong>Total Amount (incl. ₱45 delivery):</strong> ${formatPeso(order.total)}</p>
  `;
  document.getElementById('orderModal').classList.add('open');
}

function openEditOrderModal(refNo) {
  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const order = orders.find(o => o.refNo === refNo);
  if (!order || order.status !== 'Pending') return;

  document.getElementById('orderModalTitle').textContent = `Edit Delivery Details (${order.refNo})`;
  document.getElementById('orderModalBody').innerHTML = `
    <form onsubmit="saveEditedOrder(event, '${order.refNo}')">
      <div class="form-group">
        <label>Mobile Number *</label>
        <input type="tel" id="editOrderPhone" value="${order.customerPhone}" required />
      </div>
      <div class="form-group">
        <label>Delivery Address *</label>
        <textarea id="editOrderAddress" rows="3" required>${order.customerAddress}</textarea>
      </div>
      <div class="form-group">
        <label>Delivery Notes</label>
        <input type="text" id="editOrderNotes" value="${order.notes === 'None' ? '' : order.notes}" />
      </div>
      <button type="submit" class="btn btn-primary btn-full">Save Changes</button>
    </form>
  `;
  document.getElementById('orderModal').classList.add('open');
}

function saveEditedOrder(event, refNo) {
  event.preventDefault();
  const phone = document.getElementById('editOrderPhone').value.trim();
  const address = document.getElementById('editOrderAddress').value.trim();
  const notes = document.getElementById('editOrderNotes').value.trim();

  if (!/^09\d{9}$/.test(phone) || address.length < 8) {
    showToast('Please enter a valid 11-digit mobile number and complete address.');
    return;
  }

  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const order = orders.find(o => o.refNo === refNo);
  if (order) {
    order.customerPhone = phone;
    order.customerAddress = address;
    order.notes = notes || 'None';
    setStorageData(STORAGE_KEYS.ORDERS, orders);
    renderOrdersTable();
    closeOrderModal();
    showToast(`Order ${refNo} updated!`);
  }
}

function cancelCustomerOrder(refNo) {
  if (!confirm(`Are you sure you want to cancel order ${refNo}?`)) return;

  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const order = orders.find(o => o.refNo === refNo);
  if (order && order.status === 'Pending') {
    order.status = 'Cancelled';
    const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
    order.items.forEach(item => {
      const dish = menu.find(m => m.id === item.id);
      if (dish) dish.stock += item.qty;
    });
    setStorageData(STORAGE_KEYS.MENU, menu);
    setStorageData(STORAGE_KEYS.ORDERS, orders);
    renderOrdersTable();
    showToast(`Order ${refNo} has been cancelled.`);
  }
}

function adminUpdateOrderStatus(refNo, newStatus) {
  const orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  const order = orders.find(o => o.refNo === refNo);
  if (order) {
    order.status = newStatus;
    setStorageData(STORAGE_KEYS.ORDERS, orders);
    renderOrdersTable();
    showToast(`Order ${refNo} status updated to "${newStatus}".`);
  }
}

function deleteOrderRecord(refNo) {
  if (!confirm(`Permanently delete order record ${refNo}?`)) return;
  let orders = getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  orders = orders.filter(o => o.refNo !== refNo);
  setStorageData(STORAGE_KEYS.ORDERS, orders);
  renderOrdersTable();
  showToast(`Record ${refNo} deleted.`);
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
}

/* ==================== ADMIN MENU CRUD ==================== */
function renderAdminMenuTable() {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const tbody = document.getElementById('adminMenuTableBody');

  tbody.innerHTML = menu.map(item => `
    <tr>
      <td><img src="${item.image}" alt="${item.name}" class="admin-thumb" onerror="this.src='${FALLBACK_IMAGE}'" /></td>
      <td><strong>${item.name}</strong></td>
      <td>${item.category}</td>
      <td>${formatPeso(item.price)}</td>
      <td>${item.stock}</td>
      <td style="white-space:nowrap;">
        <button class="btn btn-secondary btn-sm" onclick="editDish('${item.id}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteDish('${item.id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function toggleAddDishForm() {
  const form = document.getElementById('adminDishForm');
  form.classList.toggle('hidden');
  if (form.classList.contains('hidden')) resetDishForm();
}

function resetDishForm() {
  document.getElementById('adminDishForm').reset();
  document.getElementById('editDishId').value = '';
  document.getElementById('adminDishForm').classList.add('hidden');
}

function handleSaveDish(event) {
  event.preventDefault();
  const editId = document.getElementById('editDishId').value;
  const name = document.getElementById('dishName').value.trim();
  const category = document.getElementById('dishCategory').value;
  const price = parseFloat(document.getElementById('dishPrice').value);
  const stock = parseInt(document.getElementById('dishStock').value, 10);
  const image = document.getElementById('dishImage').value.trim();
  const description = document.getElementById('dishDesc').value.trim();

  if (!name || isNaN(price) || price <= 0 || isNaN(stock) || stock < 0) {
    showToast('Please enter valid dish details.');
    return;
  }

  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);

  if (editId) {
    const dish = menu.find(m => m.id === editId);
    if (dish) {
      dish.name = name;
      dish.category = category;
      dish.price = price;
      dish.stock = stock;
      dish.image = image || FALLBACK_IMAGE;
      dish.description = description;
    }
    showToast(`Updated "${name}"!`);
  } else {
    menu.unshift({
      id: 'FOOD-' + Date.now(),
      name,
      category,
      price,
      stock,
      featured: false,
      image: image || FALLBACK_IMAGE,
      description
    });
    showToast(`Added "${name}" to the menu!`);
  }

  setStorageData(STORAGE_KEYS.MENU, menu);
  resetDishForm();
  renderAdminMenuTable();
  renderMenu();
  renderFeaturedMenu();
}

function editDish(foodId) {
  const menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  const dish = menu.find(m => m.id === foodId);
  if (!dish) return;

  document.getElementById('editDishId').value = dish.id;
  document.getElementById('dishName').value = dish.name;
  document.getElementById('dishCategory').value = dish.category;
  document.getElementById('dishPrice').value = dish.price;
  document.getElementById('dishStock').value = dish.stock;
  document.getElementById('dishImage').value = dish.image;
  document.getElementById('dishDesc').value = dish.description;

  document.getElementById('adminDishForm').classList.remove('hidden');
  document.getElementById('adminDishForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteDish(foodId) {
  if (!confirm('Remove this dish from the Kanyummy menu?')) return;
  let menu = getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  menu = menu.filter(m => m.id !== foodId);
  setStorageData(STORAGE_KEYS.MENU, menu);
  renderAdminMenuTable();
  renderMenu();
  renderFeaturedMenu();
  showToast('Dish removed from menu.');
}

function resetDemoData() {
  if (!confirm('Reset all menu items, accounts, and orders back to default demo data?')) return;
  localStorage.removeItem(STORAGE_KEYS.MENU);
  localStorage.removeItem(STORAGE_KEYS.USERS);
  localStorage.removeItem(STORAGE_KEYS.ORDERS);
  localStorage.removeItem(STORAGE_KEYS.CART);
  updateCartBadges();
  renderFeaturedMenu();
  renderMenu();
  renderRecordsPage();
  showToast('Demo data has been reset!');
}

/* ==================== INITIALIZE APP ==================== */
document.addEventListener('DOMContentLoaded', () => {
  getStorageData(STORAGE_KEYS.MENU, DEFAULT_MENU);
  getStorageData(STORAGE_KEYS.USERS, DEFAULT_USERS);
  getStorageData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);

  updateAuthHeader();
  updateCartBadges();
  renderFeaturedMenu();
  renderMenu();
});
