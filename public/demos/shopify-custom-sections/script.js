"use strict";

/* Verdana Skin — Shopify custom sections demo
   Simulates merchant-editable theme settings + quick add + cart drawer.
   In a live Dawn theme, cart actions would call Shopify's Ajax Cart API
   (/cart/add.js, /cart/change.js) and sections would re-render via the
   Section Rendering API. Here the same UX runs on local state. */

const PRODUCTS = {
  cleanser: {
    name: "Gentle Milk Cleanser",
    note: "Oat + chamomile · All skin types",
    initial: "C",
    thumbBg: "#dce5d8",
    variantLabel: "Size",
    variants: [
      { id: "cleanser-150", label: "150 ml", detail: "Full size", price: 34 },
      { id: "cleanser-50", label: "50 ml", detail: "Travel", price: 18 },
      { id: "cleanser-refill", label: "150 ml refill", detail: "Save 15%", price: 29 }
    ]
  },
  serum: {
    name: "Renewal Face Serum",
    note: "Bakuchiol 1% · Evening use",
    initial: "S",
    thumbBg: "#f0d9c8",
    variantLabel: "Size",
    variants: [
      { id: "serum-30", label: "30 ml", detail: "Full size", price: 58 },
      { id: "serum-15", label: "15 ml", detail: "Trial", price: 34 },
      { id: "serum-refill", label: "30 ml refill", detail: "Save 15%", price: 49 }
    ]
  },
  moisturizer: {
    name: "Cloud Whip Moisturizer",
    note: "Ceramides + squalane · Day & night",
    initial: "M",
    thumbBg: "#f3e9dc",
    variantLabel: "Size",
    variants: [
      { id: "moisturizer-50", label: "50 ml", detail: "Full size", price: 46 },
      { id: "moisturizer-100", label: "100 ml", detail: "Value jar", price: 78 },
      { id: "moisturizer-refill", label: "50 ml refill", detail: "Save 15%", price: 39 }
    ]
  },
  oil: {
    name: "Botanical Face Oil",
    note: "Rosehip + sea buckthorn · 3 drops",
    initial: "O",
    thumbBg: "#dce5d8",
    variantLabel: "Size",
    variants: [
      { id: "oil-30", label: "30 ml", detail: "Full size", price: 42 },
      { id: "oil-10", label: "10 ml", detail: "Travel", price: 19 },
      { id: "oil-refill", label: "30 ml refill", detail: "Save 15%", price: 36 }
    ]
  }
};

const FREE_SHIPPING_THRESHOLD = 75;
const money = (value) => "$" + value.toFixed(2);

/* ---------------- Cart state ---------------- */
/** Map of variantId -> { productKey, variant, qty } */
const cart = new Map();

const els = {
  announcementBar: document.getElementById("announcementBar"),
  announcementText: document.getElementById("announcementText"),
  hero: document.querySelector(".hero"),
  heroHeading: document.getElementById("heroHeading"),
  heroButton: document.getElementById("heroButton"),
  faqSection: document.getElementById("faq"),
  newsletterSection: document.getElementById("newsletter"),
  cartCount: document.getElementById("cartCount"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartItems: document.getElementById("cartItems"),
  cartEmpty: document.getElementById("cartEmpty"),
  cartFoot: document.getElementById("cartFoot"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShipping: document.getElementById("cartShipping"),
  shippingMessage: document.getElementById("shippingMessage"),
  shippingBar: document.getElementById("shippingBar"),
  shippingFill: document.getElementById("shippingFill"),
  overlay: document.getElementById("overlay"),
  quickAdd: document.getElementById("quickAdd"),
  cartDrawer: document.getElementById("cartDrawer"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 3200);
}

function cartTotals() {
  let count = 0;
  let subtotal = 0;
  cart.forEach((item) => {
    count += item.qty;
    subtotal += item.qty * item.variant.price;
  });
  return { count, subtotal };
}

function renderCart() {
  const { count, subtotal } = cartTotals();

  els.cartCount.textContent = String(count);
  els.cartCount.setAttribute("aria-label", count + (count === 1 ? " item" : " items") + " in cart");
  els.cartDrawerCount.textContent = "(" + count + ")";

  els.cartItems.innerHTML = "";
  cart.forEach((item, variantId) => {
    const product = PRODUCTS[item.productKey];
    const li = document.createElement("li");
    li.className = "cart-item";

    const thumb = document.createElement("div");
    thumb.className = "cart-thumb";
    thumb.style.background = product.thumbBg;
    thumb.textContent = product.initial;
    thumb.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = product.name;
    const variantLine = document.createElement("p");
    variantLine.className = "cart-item-variant";
    variantLine.textContent = item.variant.label + " · " + money(item.variant.price) + " each";

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const stepper = document.createElement("div");
    stepper.className = "qty-stepper";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity of " + product.name + " " + item.variant.label);
    minus.addEventListener("click", () => changeQty(variantId, -1));
    const qtyOut = document.createElement("output");
    qtyOut.textContent = String(item.qty);
    qtyOut.setAttribute("aria-label", "Quantity");
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity of " + product.name + " " + item.variant.label);
    plus.addEventListener("click", () => changeQty(variantId, 1));
    stepper.append(minus, qtyOut, plus);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "cart-remove";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + product.name + " " + item.variant.label + " from cart");
    remove.addEventListener("click", () => {
      cart.delete(variantId);
      renderCart();
      showToast(product.name + " removed from cart.");
    });

    controls.append(stepper, remove);
    body.append(title, variantLine, controls);

    const linePrice = document.createElement("p");
    linePrice.className = "cart-item-price";
    linePrice.textContent = money(item.qty * item.variant.price);

    li.append(thumb, body, linePrice);
    els.cartItems.appendChild(li);
  });

  const isEmpty = count === 0;
  els.cartEmpty.hidden = !isEmpty;
  els.cartFoot.hidden = isEmpty;
  els.cartSubtotal.textContent = money(subtotal);

  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  if (remaining <= 0) {
    els.shippingMessage.textContent = "Free carbon-neutral shipping unlocked.";
    els.cartShipping.textContent = "Free";
  } else {
    els.shippingMessage.textContent =
      "You’re " + money(remaining) + " away from free shipping.";
    els.cartShipping.textContent = "Calculated at checkout";
  }
  const progress = Math.min(subtotal, FREE_SHIPPING_THRESHOLD);
  els.shippingFill.style.width = (progress / FREE_SHIPPING_THRESHOLD) * 100 + "%";
  els.shippingBar.setAttribute("aria-valuenow", String(Math.round(progress)));
}

function changeQty(variantId, delta) {
  const item = cart.get(variantId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.delete(variantId);
  renderCart();
}

function addToCart(productKey, variant, qty) {
  const existing = cart.get(variant.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.set(variant.id, { productKey, variant, qty });
  }
  renderCart();
}

/* ---------------- Dialog management ---------------- */
let lastFocused = null;
let openDialogEl = null;

function openDialog(el) {
  lastFocused = document.activeElement;
  openDialogEl = el;
  els.overlay.hidden = false;
  el.hidden = false;
  document.body.style.overflow = "hidden";
  const focusTarget = el.querySelector("button, input, select, [tabindex]") || el;
  focusTarget.focus();
}

function closeDialog() {
  if (!openDialogEl) return;
  openDialogEl.hidden = true;
  openDialogEl = null;
  els.overlay.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

els.overlay.addEventListener("click", closeDialog);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && openDialogEl) {
    closeDialog();
    return;
  }
  if (event.key !== "Tab" || !openDialogEl) return;
  const focusables = Array.from(
    openDialogEl.querySelectorAll("button, input, select, a[href], [tabindex]:not([tabindex='-1'])")
  ).filter((node) => !node.disabled && node.offsetParent !== null);
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------------- Quick add ---------------- */
const quickAdd = {
  title: document.getElementById("quickAddTitle"),
  note: document.getElementById("quickAddNote"),
  legend: document.getElementById("variantLegend"),
  options: document.getElementById("variantOptions"),
  price: document.getElementById("quickAddPrice"),
  qtyValue: document.getElementById("qtyValue"),
  submit: document.getElementById("quickAddSubmit"),
  productKey: null,
  variant: null,
  qty: 1
};

function updateQuickAddPrice() {
  if (!quickAdd.variant) return;
  quickAdd.price.textContent = money(quickAdd.variant.price * quickAdd.qty);
  quickAdd.qtyValue.textContent = String(quickAdd.qty);
  quickAdd.submit.textContent =
    "Add to cart — " + money(quickAdd.variant.price * quickAdd.qty);
}

function openQuickAdd(productKey) {
  const product = PRODUCTS[productKey];
  if (!product) return;
  quickAdd.productKey = productKey;
  quickAdd.variant = product.variants[0];
  quickAdd.qty = 1;

  quickAdd.title.textContent = product.name;
  quickAdd.note.textContent = product.note;
  quickAdd.legend.textContent = product.variantLabel;
  quickAdd.options.innerHTML = "";

  product.variants.forEach((variant, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "variant-option" + (index === 0 ? " is-selected" : "");
    button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
    const label = document.createElement("span");
    label.textContent = variant.label + " · " + money(variant.price);
    const detail = document.createElement("small");
    detail.textContent = variant.detail;
    button.append(label, detail);
    button.addEventListener("click", () => {
      quickAdd.variant = variant;
      quickAdd.options.querySelectorAll(".variant-option").forEach((node) => {
        node.classList.remove("is-selected");
        node.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-selected");
      button.setAttribute("aria-pressed", "true");
      updateQuickAddPrice();
    });
    quickAdd.options.appendChild(button);
  });

  updateQuickAddPrice();
  openDialog(els.quickAdd);
}

document.querySelectorAll("[data-quick-add]").forEach((button) => {
  button.addEventListener("click", () => openQuickAdd(button.getAttribute("data-quick-add")));
});
document.getElementById("quickAddClose").addEventListener("click", closeDialog);
document.getElementById("qtyMinus").addEventListener("click", () => {
  quickAdd.qty = Math.max(1, quickAdd.qty - 1);
  updateQuickAddPrice();
});
document.getElementById("qtyPlus").addEventListener("click", () => {
  quickAdd.qty = Math.min(10, quickAdd.qty + 1);
  updateQuickAddPrice();
});
quickAdd.submit.addEventListener("click", () => {
  if (!quickAdd.productKey || !quickAdd.variant) return;
  const product = PRODUCTS[quickAdd.productKey];
  addToCart(quickAdd.productKey, quickAdd.variant, quickAdd.qty);
  closeDialog();
  openDialog(els.cartDrawer);
  showToast(product.name + " (" + quickAdd.variant.label + ") added to cart.");
});

/* ---------------- Cart drawer ---------------- */
document.getElementById("cartOpen").addEventListener("click", () => openDialog(els.cartDrawer));
document.getElementById("cartClose").addEventListener("click", closeDialog);
document.getElementById("checkoutButton").addEventListener("click", () => {
  showToast("Demo checkout — in a live store this hands off to Shopify checkout.");
});

/* ---------------- FAQ accordion ---------------- */
document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const isOpen = trigger.getAttribute("aria-expanded") === "true";

    document.querySelectorAll(".accordion-trigger").forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
      if (otherPanel) otherPanel.hidden = true;
    });

    trigger.setAttribute("aria-expanded", isOpen ? "false" : "true");
    if (panel) panel.hidden = isOpen;
  });
});

/* ---------------- Newsletter ---------------- */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = newsletterEmail.value.trim();
  const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!looksValid) {
    newsletterMessage.textContent = "Please enter a valid email address.";
    newsletterMessage.className = "form-message is-error";
    newsletterEmail.focus();
    return;
  }
  newsletterMessage.textContent =
    "Welcome to the Sunday Skin Letter. A confirmation would land in " + value + " in a live store.";
  newsletterMessage.className = "form-message is-success";
  newsletterForm.reset();
});

/* ---------------- Theme editor simulator ----------------
   Each control mirrors a {% schema %} setting in sections/*.liquid:
   - text settings        -> announcement text, hero heading, button label
   - color settings       -> hero background swatches
   - checkbox settings    -> section visibility, hero alignment
   - range setting        -> section spacing (padding_top / padding_bottom)
   - select setting       -> products per row (columns_desktop)          */

const ctl = {
  announcement: document.getElementById("ctlAnnouncement"),
  showAnnouncement: document.getElementById("ctlShowAnnouncement"),
  heroHeading: document.getElementById("ctlHeroHeading"),
  heroButton: document.getElementById("ctlHeroButton"),
  heroCenter: document.getElementById("ctlHeroCenter"),
  spacing: document.getElementById("ctlSpacing"),
  spacingOut: document.getElementById("spacingOut"),
  columns: document.getElementById("ctlColumns"),
  showFaq: document.getElementById("ctlShowFaq"),
  showNewsletter: document.getElementById("ctlShowNewsletter"),
  swatches: Array.from(document.querySelectorAll(".swatch"))
};

const DEFAULTS = {
  announcement: ctl.announcement.value,
  heroHeading: ctl.heroHeading.value,
  heroButton: ctl.heroButton.value,
  spacing: ctl.spacing.value,
  columns: ctl.columns.value
};

function applyEditorSettings() {
  els.announcementText.textContent =
    ctl.announcement.value.trim() || "Free carbon-neutral shipping on orders over $75";
  els.announcementBar.hidden = !ctl.showAnnouncement.checked;

  els.heroHeading.textContent =
    ctl.heroHeading.value.trim() || "Skin that feels like a deep breath.";
  els.heroButton.textContent = ctl.heroButton.value.trim() || "Shop the ritual";
  els.hero.classList.toggle("is-centered", ctl.heroCenter.checked);

  document.documentElement.style.setProperty("--section-spacing", ctl.spacing.value + "px");
  ctl.spacingOut.textContent = ctl.spacing.value + "px";
  document.documentElement.style.setProperty("--product-columns", ctl.columns.value);

  els.faqSection.hidden = !ctl.showFaq.checked;
  els.newsletterSection.hidden = !ctl.showNewsletter.checked;
}

[
  ctl.announcement,
  ctl.showAnnouncement,
  ctl.heroHeading,
  ctl.heroButton,
  ctl.heroCenter,
  ctl.spacing,
  ctl.columns,
  ctl.showFaq,
  ctl.showNewsletter
].forEach((control) => {
  control.addEventListener("input", applyEditorSettings);
  control.addEventListener("change", applyEditorSettings);
});

ctl.swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.documentElement.style.setProperty("--hero-bg", swatch.dataset.heroBg);
    document.documentElement.style.setProperty("--hero-ink", swatch.dataset.heroInk);
    ctl.swatches.forEach((node) => {
      node.classList.remove("is-active");
      node.setAttribute("aria-pressed", "false");
    });
    swatch.classList.add("is-active");
    swatch.setAttribute("aria-pressed", "true");
  });
});

document.getElementById("editorReset").addEventListener("click", () => {
  ctl.announcement.value = DEFAULTS.announcement;
  ctl.heroHeading.value = DEFAULTS.heroHeading;
  ctl.heroButton.value = DEFAULTS.heroButton;
  ctl.spacing.value = DEFAULTS.spacing;
  ctl.columns.value = DEFAULTS.columns;
  ctl.showAnnouncement.checked = true;
  ctl.heroCenter.checked = false;
  ctl.showFaq.checked = true;
  ctl.showNewsletter.checked = true;
  if (ctl.swatches[0]) ctl.swatches[0].click();
  applyEditorSettings();
  showToast("Theme settings reset to defaults.");
});

/* Editor panel collapse (useful on small screens) */
const editorToggle = document.getElementById("editorToggle");
const editorBody = document.getElementById("editorBody");
editorToggle.addEventListener("click", () => {
  const expanded = editorToggle.getAttribute("aria-expanded") === "true";
  editorToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
  editorToggle.querySelector(".editor-toggle-label").textContent = expanded ? "Show" : "Hide";
  editorBody.hidden = expanded;
});
if (window.matchMedia("(max-width: 880px)").matches) {
  editorToggle.click();
}

/* ---------------- Init ---------------- */
applyEditorSettings();
renderCart();
