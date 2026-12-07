const STORAGE_KEYS = {
  MENU: "sizzling_hub_menu_v2",
  ORDERS: "sizzling_hub_orders_v2",
  USERS: "sizzling_hub_users_v2",
  CURRENT_USER: "sizzling_hub_current_user_v2",
  ADMIN_AUTH: "sizzling_hub_admin_logged_in_v2"
};

const PACKAGING_FEE_PER_ITEM = 15;

function makeDishArt(title, accentColor, garnishEmoji, plateEmoji) {
  const safeTitle = String(title).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
      <defs>
        <radialGradient id="glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#1b120d" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="url(#glow)"/>
      <ellipse cx="240" cy="158" rx="135" ry="64" fill="#2c2420" stroke="#785e4c" stroke-width="6"/>
      <ellipse cx="240" cy="154" rx="112" ry="48" fill="#18120f" stroke="${accentColor}" stroke-width="2.5"/>
      <text x="240" y="168" font-size="56" text-anchor="middle">${plateEmoji}</text>
      <text x="145" y="118" font-size="30" text-anchor="middle">${garnishEmoji}</text>
      <text x="336" y="122" font-size="28" text-anchor="middle">🔥</text>
      <rect x="24" y="232" width="432" height="44" rx="10" fill="rgba(18,13,10,0.72)"/>
      <text x="240" y="260" fill="#fff7ed" font-family="system-ui, sans-serif" font-size="18" font-weight="700" text-anchor="middle">${safeTitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const HERO_ART = makeDishArt("SIZZLING PLATE HUB", "#f59e0b", "🌶️", "🍳");

const DEFAULT_MENU = [
  {
    id: "SIZ-01",
    name: "Sizzling Sisig Plate",
    category: "Pork & Beef",
    price: 165,
    description: "Crispy pork sisig with calamansi, chili, and egg on hot plate.",
    image: makeDishArt("Sizzling Sisig Plate", "#ef4444", "🍋", "🍳"),
    available: true
  },
  {
    id: "SIZ-02",
    name: "Sizzling Beef Salpicao",
    category: "Pork & Beef",
    price: 210,
    description: "Tender beef cubes tossed in roasted garlic and savory glaze.",
    image: makeDishArt("Sizzling Beef Salpicao", "#f59e0b", "🧄", "🥩"),
    available: true
  },
  {
    id: "SIZ-03",
    name: "Sizzling Honey Garlic Chicken",
    category: "Chicken & Seafood",
    price: 175,
    description: "Juicy boneless chicken glazed with sweet-spicy honey garlic sauce.",
    image: makeDishArt("Honey Garlic Chicken", "#fb923c", "🍯", "🍗"),
    available: true
  },
  {
    id: "SIZ-04",
    name: "Sizzling Gambas & Buttered Shrimp",
    category: "Chicken & Seafood",
    price: 225,
    description: "Savory shrimp cooked in butter, garlic, and mild chili.",
    image: makeDishArt("Sizzling Gambas", "#f43f5e", "🧈", "🍤"),
    available: true
  },
  {
    id: "SIZ-05",
    name: "Garlic Butter Rice Platter",
    category: "Sides & Drinks",
    price: 65,
    description: "Fragrant steamed rice toasted with butter and minced garlic.",
    image: makeDishArt("Garlic Butter Rice", "#eab308", "🧄", "🍚"),
    available: true
  },
  {
    id: "SIZ-06",
    name: "Iced Calamansi Cooler",
    category: "Sides & Drinks",
    price: 55,
    description: "Refreshing chilled calamansi juice to balance sizzling flavors.",
    image: makeDishArt("Iced Calamansi Cooler", "#22c55e", "🧊", "🍹"),
    available: true
  }
];

const DEFAULT_ORDERS = [
  {
    refNumber: "SZ-1001",
    createdAt: "2026-12-02 18:30",
    userEmail: "maria@example.com",
    customerName: "Maria Santos",
    customerPhone: "09171234567",
    orderType: "Delivery",
    customerAddress: "14 Mabini St., Brgy. San Jose, Mexico, Pampanga",
    spiceLevel: "Medium Spicy",
    notes: "Extra calamansi please",
    items: [
      { id: "SIZ-01", name: "Sizzling Sisig Plate", price: 165, qty: 2 },
      { id: "SIZ-05", name: "Garlic Butter Rice Platter", price: 65, qty: 2 }
    ],
    subtotal: 460,
    packagingFee: 60,
    total: 520,
    status: "Preparing"
  }
];

let state = {
  menu: [],
  orders: [],
  users: [],
  currentUser: null,
  cart: [],
  isAdmin: false
};

const els = {
  heroImg: document.getElementById("hero-sizzle-img"),
  navButtons: document.querySelectorAll(".nav-btn"),
  accountNavBtn: document.getElementById("account-nav-btn"),
  sections: document.querySelectorAll(".page-section"),
  feedbackBanner: document.getElementById("feedback-banner"),
  menuGrid: document.getElementById("menu-grid"),
  menuSearch: document.getElementById("menu-search"),
  categoryFilter: document.getElementById("category-filter"),
  cartCountBadge: document.getElementById("cart-count-badge"),
  cartItems: document.getElementById("cart-items"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartPackaging: document.getElementById("cart-packaging"),
  cartTotal: document.getElementById("cart-total"),
  checkoutForm: document.getElementById("checkout-form"),
  orderType