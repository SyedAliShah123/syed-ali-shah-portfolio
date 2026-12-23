"use strict";

/* Atlas Supply — self-initiated WooCommerce demo storefront.
   Simulated catalog, cart, coupons, shipping, and checkout.
   No real orders or payments. */

const PRODUCTS = [
  {
    id: "voyager-pack",
    name: "Voyager Pack 20L",
    category: "carry",
    price: 128,
    compareAt: 148,
    badge: "Bestseller",
    tagline: "Padded 16-inch laptop sleeve, weatherproof shell, magnetic buckles.",
    description: "A 20-litre everyday pack that moves from commute to weekend without changing bags. Separate laptop compartment, hidden passport pocket, and a luggage strap for travel days.",
    variantLabel: "Colour",
    variants: ["Forest", "Charcoal", "Sand"],
    specs: { Material: "Recycled ballistic nylon", Capacity: "20 L", Laptop: 'Up to 16"', Weight: "1.1 kg" },
    art: "backpack", bg: "#E9E0CF", main: "#14532D", accent: "#E85D2F"
  },
  {
    id: "trail-bottle",
    name: "Trail Bottle 750ml",
    category: "drinkware",
    price: 34,
    compareAt: null,
    badge: null,
    tagline: "Double-wall steel, keeps drinks cold 24 hours, fits cup holders.",
    description: "Vacuum-insulated stainless steel with a powder-coat grip and a leak-proof cap you can open with gloves on. Wide mouth for ice cubes and easy cleaning.",
    variantLabel: "Colour",
    variants: ["Ocean", "Forest", "Clay"],
    specs: { Material: "18/8 stainless steel", Capacity: "750 ml", Insulation: "Cold 24h / hot 12h", Weight: "340 g" },
    art: "bottle", bg: "#DCE8DE", main: "#2E6E8E", accent: "#F7F3EC"
  },
  {
    id: "field-notebook",
    name: "Field Notebook Trio",
    category: "desk",
    price: 18,
    compareAt: null,
    badge: null,
    tagline: "Three pocket notebooks, dotted pages, lay-flat stitched binding.",
    description: "Pocket-sized notebooks with 64 dotted pages each, numbered for indexing, and a back pocket for receipts and cards. Paper handles fountain pen without bleed-through.",
    variantLabel: "Cover set",
    variants: ["Earth tones", "Mono", "Bright"],
    specs: { Pages: "64 per book", Paper: "100 gsm dotted", Size: "9 × 14 cm", Binding: "Stitched, lay-flat" },
    art: "notebook", bg: "#F3E7CE", main: "#C9A227", accent: "#17201B"
  },
  {
    id: "desk-organizer",
    name: "Meridian Desk Organizer",
    category: "desk",
    price: 56,
    compareAt: 68,
    badge: "Sale",
    tagline: "Solid oak tray with phone slot, pen rail, and cable notch.",
    description: "One tray for everything that usually spreads across the desk. Milled from solid oak with a felt-lined base so it will not scratch the surface underneath.",
    variantLabel: "Finish",
    variants: ["Natural oak", "Smoked oak"],
    specs: { Material: "Solid oak, wool felt", Size: "28 × 12 cm", Slots: "Phone, pens, cards", Weight: "620 g" },
    art: "organizer", bg: "#EFE3D2", main: "#A9743F", accent: "#17201B"
  },
  {
    id: "halo-lamp",
    name: "Halo Desk Lamp",
    category: "desk",
    price: 84,
    compareAt: null,
    badge: "New",
    tagline: "Warm-to-cool light, touch dimmer, USB-C powered.",
    description: "A weighted-base lamp with three colour temperatures and stepless dimming. The arm folds flat for storage and the head rotates to light a page, not your eyes.",
    variantLabel: "Colour",
    variants: ["Matte black", "Cream"],
    specs: { Light: "2700–5000 K", Power: "USB-C, 10 W", Controls: "Touch dimmer", Height: "38 cm max" },
    art: "lamp", bg: "#E4E7EF", main: "#17201B", accent: "#C9A227"
  },
  {
    id: "tech-pouch",
    name: "Circuit Tech Pouch",
    category: "tech",
    price: 42,
    compareAt: null,
    badge: null,
    tagline: "Elastic loops and mesh pockets for cables, chargers, and drives.",
    description: "Stops the cable nest at the bottom of your bag. Padded walls protect hard drives, and the clamshell opening lays flat so everything is visible at once.",
    variantLabel: "Size",
    variants: ["Standard", "Large"],
    specs: { Material: "Recycled ripstop", Pockets: "6 elastic + 2 mesh", Closure: "YKK zip", Weight: "180 g" },
    art: "pouch", bg: "#E9E0CF", main: "#3D4741", accent: "#E85D2F"
  },
  {
    id: "laptop-stand",
    name: "Summit Laptop Stand",
    category: "tech",
    price: 64,
    compareAt: null,
    badge: null,
    tagline: "Aluminium riser, six height settings, folds to 2 cm flat.",
    description: "Raises your screen to eye level and folds into a sleeve pocket. Silicone pads grip the desk and the laptop, and the open frame keeps airflow under the machine.",
    variantLabel: "Finish",
    variants: ["Silver", "Space grey"],
    specs: { Material: "Anodised aluminium", Heights: "6 settings", Fits: '11–17" laptops', Weight: "540 g" },
    art: "stand", bg: "#DDE6E2", main: "#6B756E", accent: "#17201B"
  },
  {
    id: "gan-charger",
    name: "Volt 65W GaN Charger",
    category: "tech",
    price: 48,
    compareAt: 58,
    badge: "Sale",
    tagline: "Two USB-C ports, charges a laptop and phone together.",
    description: "Gallium-nitride fast charger roughly half the size of a standard laptop brick. Smart power split gives the laptop priority while topping up a phone or earbuds.",
    variantLabel: "Plug type",
    variants: ["Type C (EU/PK)", "Type G (UK)", "Type A (US)"],
    specs: { Output: "65 W total", Ports: "2 × USB-C", Protocol: "USB PD 3.0", Weight: "112 g" },
    art: "charger", bg: "#F3E7CE", main: "#F7F3EC", accent: "#E85D2F"
  },
  {
    id: "canvas-tote",
    name: "Harbor Canvas Tote",
    category: "carry",
    price: 38,
    compareAt: null,
    badge: null,
    tagline: "16 oz canvas, interior zip pocket, carries a full grocery run.",
    description: "Heavyweight canvas tote with reinforced handles rated for serious loads. Interior zip pocket keeps keys and wallet separate from everything else.",
    variantLabel: "Colour",
    variants: ["Natural", "Forest", "Black"],
    specs: { Material: "16 oz cotton canvas", Capacity: "18 L", Pocket: "Interior zip", Handles: "Reinforced, 28 cm drop" },
    art: "tote", bg: "#EFE3D2", main: "#C9B48A", accent: "#14532D"
  },
  {
    id: "camp-mug",
    name: "Ember Camp Mug",
    category: "drinkware",
    price: 24,
    compareAt: null,
    badge: null,
    tagline: "Enamel-look steel mug with lid, desk and campsite approved.",
    description: "Double-wall steel mug with a sliding lid for the commute and a wide handle that works with gloves. The matte finish hides the evidence of a long day.",
    variantLabel: "Colour",
    variants: ["Clay", "Forest", "Cream"],
    specs: { Material: "Stainless steel", Capacity: "350 ml", Lid: "Sliding, splash-proof", Weight: "260 g" },
    art: "mug", bg: "#E9E0CF", main: "#E85D2F", accent: "#17201B"
  }
];

const CATEGORY_LABELS = { carry: "Carry", desk: "Desk", drinkware: "Drinkware", tech: "Tech" };
const FREE_SHIPPING_THRESHOLD = 75;
const FLAT_SHIPPING = 6.95;
const PROMO_CODES = { DEMO10: 0.10 };

const state = {
  category: "all",
  search: "",
  sort: "featured",
  cart: [], // { productId, variant, qty }
  promo: null,
  quickView: null, // { product, variant, qty }
  lastFocus: null
};

const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
const productById = (id) => PRODUCTS.find((p) => p.id === id);

/* ---------- SVG product art (flat, no stock images) ---------- */
function svgArt(p) {
  const { bg, main, accent } = p;
  const shapes = {
    backpack: `<rect x="118" y="78" width="64" height="40" rx="18" fill="none" stroke="${main}" stroke-width="11"/>
      <rect x="92" y="102" width="116" height="142" rx="34" fill="${main}"/>
      <rect x="118" y="162" width="64" height="58" rx="14" fill="${accent}"/>
      <rect x="136" y="140" width="28" height="10" rx="5" fill="#F7F3EC"/>`,
    bottle: `<rect x="136" y="52" width="28" height="26" rx="6" fill="#17201B"/>
      <path d="M128 84 h44 l8 22 v118 a18 18 0 0 1 -18 18 h-24 a18 18 0 0 1 -18 -18 v-118 z" fill="${main}"/>
      <rect x="120" y="150" width="60" height="16" fill="${accent}"/>`,
    notebook: `<g transform="rotate(-6 150 160)"><rect x="102" y="72" width="96" height="168" rx="10" fill="#F7F3EC"/>
      <rect x="102" y="72" width="16" height="168" fill="${main}"/>
      <rect x="134" y="104" width="44" height="9" rx="4.5" fill="${accent}"/>
      <rect x="134" y="128" width="34" height="8" rx="4" fill="#9AA39C"/>
      <rect x="134" y="146" width="38" height="8" rx="4" fill="#9AA39C"/>
      <circle cx="172" cy="206" r="13" fill="${main}"/></g>`,
    organizer: `<rect x="52" y="168" width="196" height="58" rx="12" fill="${main}"/>
      <rect x="52" y="168" width="196" height="16" rx="8" fill="${accent}" opacity="0.25"/>
      <rect x="70" y="112" width="34" height="62" rx="7" fill="#17201B"/>
      <rect x="76" y="120" width="22" height="38" rx="4" fill="#2E6E8E"/>
      <rect x="128" y="96" width="9" height="78" rx="4.5" fill="${accent}" transform="rotate(8 132 135)"/>
      <rect x="152" y="96" width="9" height="78" rx="4.5" fill="#E85D2F" transform="rotate(14 156 135)"/>
      <rect x="196" y="140" width="36" height="34" rx="5" fill="#F7F3EC"/>`,
    lamp: `<circle cx="196" cy="86" r="34" fill="${accent}"/>
      <path d="M196 86 L128 196" stroke="${main}" stroke-width="14" stroke-linecap="round"/>
      <path d="M128 196 L104 238" stroke="${main}" stroke-width="14" stroke-linecap="round"/>
      <rect x="66" y="236" width="86" height="16" rx="8" fill="${main}"/>
      <circle cx="128" cy="196" r="13" fill="${accent}"/>`,
    pouch: `<rect x="62" y="110" width="176" height="108" rx="26" fill="${main}"/>
      <rect x="62" y="148" width="176" height="10" fill="${accent}"/>
      <rect x="196" y="138" width="26" height="16" rx="6" fill="#F7F3EC"/>
      <rect x="92" y="182" width="52" height="9" rx="4.5" fill="#F7F3EC" opacity="0.7"/>
      <rect x="92" y="198" width="36" height="9" rx="4.5" fill="#F7F3EC" opacity="0.45"/>`,
    stand: `<path d="M84 218 L196 118 l14 12 L110 232 z" fill="${main}"/>
      <path d="M110 232 h118" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      <path d="M196 118 l26 108" stroke="${main}" stroke-width="13" stroke-linecap="round"/>
      <rect x="78" y="196" width="34" height="14" rx="7" fill="${accent}" transform="rotate(-42 95 203)"/>`,
    charger: `<rect x="104" y="104" width="92" height="92" rx="24" fill="${main}" stroke="#DDD3BE" stroke-width="3"/>
      <rect x="128" y="62" width="12" height="46" rx="6" fill="#9AA39C"/>
      <rect x="160" y="62" width="12" height="46" rx="6" fill="#9AA39C"/>
      <path d="M156 122 l-22 34 h16 l-6 26 26 -36 h-17 z" fill="${accent}"/>`,
    tote: `<path d="M112 108 a38 38 0 0 1 76 0" fill="none" stroke="${accent}" stroke-width="11"/>
      <path d="M84 108 h132 l12 128 a10 10 0 0 1 -10 11 h-136 a10 10 0 0 1 -10 -11 z" fill="${main}"/>
      <path d="M122 150 l28 -44 28 44 z" fill="${accent}"/>
      <rect x="138" y="178" width="24" height="8" rx="4" fill="${accent}"/>`,
    mug: `<path d="M196 132 h18 a30 30 0 0 1 0 60 h-20" fill="none" stroke="${main}" stroke-width="15"/>
      <path d="M96 104 h104 l-8 128 a14 14 0 0 1 -14 13 h-60 a14 14 0 0 1 -14 -13 z" fill="${main}"/>
      <rect x="92" y="88" width="112" height="18" rx="9" fill="${accent}"/>
      <path d="M128 168 l20 -30 20 30 z" fill="#F7F3EC"/>`
  };
  return `<svg viewBox="0 0 300 300" role="img" aria-label="${p.name} illustration"><rect width="300" height="300" fill="${bg}"/><circle cx="248" cy="52" r="30" fill="${accent}" opacity="0.28"/>${shapes[p.art] || ""}</svg>`;
}

/* ---------- Catalog ---------- */
function visibleProducts() {
  let list = PRODUCTS.filter((p) =>
    (state.category === "all" || p.category === state.category) &&
    (p.name + " " + p.tagline + " " + CATEGORY_LABELS[p.category]).toLowerCase().includes(state.search)
  );
  const by = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "name-asc": (a, b) => a.name.localeCompare(b.name),
    "name-desc": (a, b) => b.name.localeCompare(a.name)
  }[state.sort];
  if (by) list = [...list].sort(by);
  return list;
}

function renderProducts() {
  const list = visibleProducts();
  $("productGrid").innerHTML = list.map((p) => `
    <li class="product-card">
      <div class="product-art">${svgArt(p)}${p.badge ? `<span class="badge${p.badge === "Sale" ? " badge-sale" : ""}">${p.badge}</span>` : ""}</div>
      <div class="product-body">
        <p class="product-category">${CATEGORY_LABELS[p.category]}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-tagline">${p.tagline}</p>
        <p class="product-price-row"><span class="price">${money(p.price)}</span>${p.compareAt ? `<span class="compare-price">${money(p.compareAt)}</span>` : ""}</p>
        <div class="product-actions">
          <button class="btn btn-outline" type="button" data-quickview="${p.id}" aria-label="Quick view ${p.name}">Quick view</button>
          <button class="btn btn-primary" type="button" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button>
        </div>
      </div>
    </li>`).join("");
  $("emptyState").hidden = list.length > 0;
  $("resultCount").textContent = list.length === PRODUCTS.length
    ? `Showing all ${list.length} products`
    : `Showing ${list.length} of ${PRODUCTS.length} products`;
}

/* ---------- Cart math ---------- */
function cartCount() { return state.cart.reduce((n, i) => n + i.qty, 0); }
function cartSubtotal() { return state.cart.reduce((n, i) => n + productById(i.productId).price * i.qty, 0); }
function totals() {
  const subtotal = cartSubtotal();
  const discount = state.promo ? subtotal * PROMO_CODES[state.promo] : 0;
  const shipping = subtotal === 0 ? 0 : (subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING);
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
function totalsHtml() {
  const t = totals();
  return `
    <div class="row"><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd></div>
    ${t.discount ? `<div class="row discount"><dt>Promo ${state.promo} (−10%)</dt><dd>−${money(t.discount)}</dd></div>` : ""}
    <div class="row"><dt>Shipping</dt><dd>${t.shipping === 0 ? "Free" : money(t.shipping)}</dd></div>
    <div class="row grand"><dt>Total</dt><dd>${money(t.total)}</dd></div>`;
}

function addToCart(productId, variant, qty) {
  const existing = state.cart.find((i) => i.productId === productId && i.variant === variant);
  if (existing) existing.qty += qty;
  else state.cart.push({ productId, variant, qty });
  renderCart();
  showToast(`${productById(productId).name} (${variant}) added to cart.`);
}

function renderCart() {
  const count = cartCount();
  $("cartCount").textContent = count;
  $("cartOpen").setAttribute("aria-label", `Open cart, ${count} item${count === 1 ? "" : "s"}`);
  $("cartEmpty").hidden = state.cart.length > 0;
  $("promoBlock").hidden = state.cart.length === 0;
  $("checkoutButton").disabled = state.cart.length === 0;

  $("cartItems").innerHTML = state.cart.map((item, idx) => {
    const p = productById(item.productId);
    return `<li class="cart-item">
      <div class="cart-item-art" aria-hidden="true">${svgArt(p)}</div>
      <div>
        <h3>${p.name}</h3>
        <p class="item-meta">${p.variantLabel}: ${item.variant} · ${money(p.price)} each</p>
        <div class="cart-item-controls">
          <span class="qty-stepper">
            <button type="button" data-cart-minus="${idx}" aria-label="Decrease quantity of ${p.name}">−</button>
            <output aria-label="Quantity">${item.qty}</output>
            <button type="button" data-cart-plus="${idx}" aria-label="Increase quantity of ${p.name}">+</button>
          </span>
          <span class="line-total">${money(p.price * item.qty)}</span>
        </div>
        <button class="remove-button" type="button" data-cart-remove="${idx}" aria-label="Remove ${p.name} from cart">Remove</button>
      </div>
    </li>`;
  }).join("");

  const t = totals();
  const remaining = FREE_SHIPPING_THRESHOLD - (t.subtotal - t.discount);
  $("freeShippingNote").textContent = state.cart.length === 0 ? ""
    : remaining > 0 ? `Add ${money(remaining)} more to unlock free shipping.`
    : "You have unlocked free shipping.";
  $("cartTotals").innerHTML = state.cart.length ? totalsHtml() : "";
}

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

/* ---------- Overlay helpers (modal + drawer) ---------- */
function openOverlay(id, focusSelector) {
  state.lastFocus = document.activeElement;
  $(id).hidden = false;
  document.body.style.overflow = "hidden";
  const target = $(id).querySelector(focusSelector);
  if (target) target.focus();
}
function closeOverlay(id) {
  $(id).hidden = true;
  document.body.style.overflow = "";
  if (state.lastFocus) state.lastFocus.focus();
}
function trapTab(event, container) {
  const focusables = [...container.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
    .filter((el) => !el.disabled && el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

/* ---------- Quick view ---------- */
function openQuickView(productId) {
  const p = productById(productId);
  state.quickView = { product: p, variant: p.variants[0], qty: 1 };
  $("qvArt").innerHTML = svgArt(p);
  $("qvCategory").textContent = CATEGORY_LABELS[p.category];
  $("qvTitle").textContent = p.name;
  $("qvPrice").innerHTML = money(p.price) + (p.compareAt ? ` <span class="compare-price">${money(p.compareAt)}</span>` : "");
  $("qvDesc").textContent = p.description;
  $("qvSpecs").innerHTML = Object.entries(p.specs).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  $("qvVariantLabel").textContent = p.variantLabel;
  $("qvVariant").innerHTML = p.variants.map((v) => `<option>${v}</option>`).join("");
  $("qvQty").textContent = "1";
  openOverlay("quickViewOverlay", "#qvClose");
}

/* ---------- Checkout ---------- */
function renderSummary() {
  $("summaryItems").innerHTML = state.cart.map((item) => {
    const p = productById(item.productId);
    return `<li><span>${p.name}<span class="item-meta">${item.variant} × ${item.qty}</span></span><strong>${money(p.price * item.qty)}</strong></li>`;
  }).join("");
  $("summaryTotals").innerHTML = totalsHtml();
}

function showSection(name) {
  $("checkout").hidden = name !== "checkout";
  $("confirmation").hidden = name !== "confirmation";
  if (name === "shop") {
    document.querySelector(".hero").scrollIntoView({ behavior: "smooth" });
  } else {
    $(name).scrollIntoView({ behavior: "smooth" });
    const heading = $(name).querySelector("h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

const VALIDATORS = {
  coName: (v) => v.trim().length >= 2,
  coEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  coPhone: (v) => v.replace(/\D/g, "").length >= 7,
  coAddress: (v) => v.trim().length >= 5,
  coCity: (v) => v.trim().length >= 2,
  coZip: (v) => v.trim().length >= 3,
  coCountry: (v) => v !== ""
};

function validateField(id) {
  const input = $(id);
  const valid = VALIDATORS[id](input.value);
  input.setAttribute("aria-invalid", String(!valid));
  $("err-" + id).hidden = valid;
  return valid;
}

/* ---------- Events ---------- */
function init() {
  renderProducts();
  renderCart();

  $("categoryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll("#categoryFilters .chip").forEach((chip) => {
      const active = chip === btn;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  });

  $("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderProducts();
  });
  $("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
  $("resetFilters").addEventListener("click", () => {
    state.category = "all"; state.search = ""; state.sort = "featured";
    $("searchInput").value = ""; $("sortSelect").value = "featured";
    document.querySelectorAll("#categoryFilters .chip").forEach((chip) => {
      const active = chip.dataset.category === "all";
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  });

  $("productGrid").addEventListener("click", (e) => {
    const qv = e.target.closest("[data-quickview]");
    const add = e.target.closest("[data-add]");
    if (qv) openQuickView(qv.dataset.quickview);
    if (add) {
      const p = productById(add.dataset.add);
      addToCart(p.id, p.variants[0], 1);
    }
  });

  /* Quick view controls */
  $("qvClose").addEventListener("click", () => closeOverlay("quickViewOverlay"));
  $("quickViewOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeOverlay("quickViewOverlay");
  });
  $("qvVariant").addEventListener("change", (e) => { state.quickView.variant = e.target.value; });
  $("qvQtyMinus").addEventListener("click", () => {
    state.quickView.qty = Math.max(1, state.quickView.qty - 1);
    $("qvQty").textContent = state.quickView.qty;
  });
  $("qvQtyPlus").addEventListener("click", () => {
    state.quickView.qty = Math.min(99, state.quickView.qty + 1);
    $("qvQty").textContent = state.quickView.qty;
  });
  $("qvAdd").addEventListener("click", () => {
    const { product, variant, qty } = state.quickView;
    closeOverlay("quickViewOverlay");
    addToCart(product.id, variant, qty);
    openOverlay("cartOverlay", "#cartClose");
  });

  /* Cart drawer */
  $("cartOpen").addEventListener("click", () => openOverlay("cartOverlay", "#cartClose"));
  $("cartClose").addEventListener("click", () => closeOverlay("cartOverlay"));
  $("keepShopping").addEventListener("click", () => closeOverlay("cartOverlay"));
  $("cartOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeOverlay("cartOverlay");
  });
  $("cartItems").addEventListener("click", (e) => {
    const minus = e.target.closest("[data-cart-minus]");
    const plus = e.target.closest("[data-cart-plus]");
    const remove = e.target.closest("[data-cart-remove]");
    if (minus) {
      const item = state.cart[Number(minus.dataset.cartMinus)];
      item.qty -= 1;
      if (item.qty <= 0) state.cart.splice(Number(minus.dataset.cartMinus), 1);
      renderCart();
    }
    if (plus) {
      state.cart[Number(plus.dataset.cartPlus)].qty = Math.min(99, state.cart[Number(plus.dataset.cartPlus)].qty + 1);
      renderCart();
    }
    if (remove) {
      const [gone] = state.cart.splice(Number(remove.dataset.cartRemove), 1);
      renderCart();
      showToast(`${productById(gone.productId).name} removed from cart.`);
    }
  });

  $("promoApply").addEventListener("click", () => {
    const code = $("promoInput").value.trim().toUpperCase();
    const msg = $("promoMessage");
    if (PROMO_CODES[code]) {
      state.promo = code;
      msg.textContent = `${code} applied — 10% off your subtotal.`;
      msg.className = "promo-message ok";
    } else {
      state.promo = null;
      msg.textContent = code ? `"${code}" is not a valid demo code. Try DEMO10.` : "Enter a promo code first.";
      msg.className = "promo-message bad";
    }
    renderCart();
  });

  $("checkoutButton").addEventListener("click", () => {
    closeOverlay("cartOverlay");
    renderSummary();
    showSection("checkout");
  });
  $("backToShop").addEventListener("click", () => showSection("shop"));
  $("continueShopping").addEventListener("click", () => showSection("shop"));

  Object.keys(VALIDATORS).forEach((id) => {
    $(id).addEventListener("blur", () => validateField(id));
    $(id).addEventListener("input", () => {
      if ($(id).getAttribute("aria-invalid") === "true") validateField(id);
    });
  });

  $("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.keys(VALIDATORS).map(validateField);
    if (results.includes(false)) {
      const firstInvalid = Object.keys(VALIDATORS).find((id) => !VALIDATORS[id]($(id).value));
      $(firstInvalid).focus();
      showToast("Please fix the highlighted fields and try again.");
      return;
    }
    const t = totals();
    const orderNumber = "DEMO-" + Math.floor(1000 + Math.random() * 9000);
    const name = $("coName").value.trim().split(" ")[0];
    const email = $("coEmail").value.trim();
    $("confirmationText").textContent =
      `Thanks, ${name}. Demo order ${orderNumber} totalling ${money(t.total)} would be confirmed to ${email} in a live store.`;
    state.cart = [];
    state.promo = null;
    $("promoInput").value = "";
    $("promoMessage").textContent = "";
    e.target.reset();
    renderCart();
    showSection("confirmation");
  });

  /* Keyboard: Escape closes, Tab stays inside open dialog */
  document.addEventListener("keydown", (e) => {
    const qvOpen = !$("quickViewOverlay").hidden;
    const cartOpen = !$("cartOverlay").hidden;
    if (e.key === "Escape") {
      if (qvOpen) closeOverlay("quickViewOverlay");
      else if (cartOpen) closeOverlay("cartOverlay");
    }
    if (e.key === "Tab") {
      if (qvOpen) trapTab(e, $("quickView"));
      else if (cartOpen) trapTab(e, $("cartDrawer"));
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
