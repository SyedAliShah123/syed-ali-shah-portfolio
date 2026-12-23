# Atlas Supply — WooCommerce Store Demo

> **Honest label:** Atlas Supply is a fictional brand. This is a **self-initiated demo build by Syed Ali Shah**, created to demonstrate a WooCommerce storefront end to end. It is not client work. No real orders, payments, or shipments take place — the cart, coupon, shipping, and checkout are simulated in the browser.

## Suggested portfolio card

- **Title:** WooCommerce Store Build — Catalog, Cart & Checkout
- **Description:** A complete storefront demo for a fictional everyday-carry brand: filterable catalog, product quick view with variations, cart drawer with coupon and free-shipping logic, and a validated checkout flow. Built to mirror a WordPress + WooCommerce + Elementor Pro + ACF setup.
- **Tags:** WooCommerce · Elementor Pro · ACF · eCommerce

## Goal

Show prospective clients and employers exactly what a store I build feels like to shop in — without showcasing any employer's or client's property. Every product, price, and visual here is fictional and owned by me, so it can be linked, screenshotted, and walked through in an interview or sales call.

## Stack (what this demo mirrors)

- **WordPress + WooCommerce** — catalog, product variations, coupons, shipping zones, taxes, order emails
- **Elementor Pro** — custom shop, product, cart, and checkout templates (Theme Builder)
- **ACF (Advanced Custom Fields)** — structured product specs (material, capacity, weight, care) editable by the store owner
- **Payments & shipping setup** — gateway configuration, flat-rate and free-shipping threshold rules
- **Performance pass** — compressed media, caching, lean checkout

This static version (`index.html`, `styles.css`, `script.js`) recreates that experience with zero dependencies: no CDNs, no web fonts, no stock images. All product visuals are hand-drawn inline SVG in flat colors.

## Features demonstrated

- **Catalog:** 10 products across Carry, Desk, Drinkware, and Tech, with category filters, live search, and sorting by price and name
- **Product quick view:** modal with description, ACF-style spec table, variant selection (colour/size/finish/plug type), and quantity stepper
- **Cart drawer:** add/remove, quantity controls, line totals, subtotal
- **Coupon logic:** `DEMO10` takes 10% off the subtotal, with inline success/error feedback
- **Shipping logic:** flat rate $6.95, free at $75+ after discount, with a progress hint in the cart
- **Checkout:** contact, shipping, and simulated payment sections with per-field validation, accessible error messages, and a live order summary
- **Order confirmation:** clearly-labelled demo confirmation with a generated demo order number; cart clears afterwards
- **Accessibility:** skip link, ARIA labels, focus-trapped modal/drawer, Escape to close, focus return, visible focus states, `prefers-reduced-motion` support
- **Responsive:** 4 → 3 → 2 → 1 column product grid, mobile-friendly drawer and checkout

## How to run

Open `index.html` directly in a browser, or serve the folder:

```bash
cd woocommerce-store
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try it: add the Voyager Pack, apply promo code **DEMO10** in the cart, then complete the demo checkout (any details work — nothing is sent anywhere).

## Case-study copy (for the portfolio page)

**The brief I set myself:** build the store I would hand to a small retail brand — fast to browse, easy to buy from, and simple for the owner to manage — and prove every step works, not just the homepage.

**What I built:** a ten-product catalog with filtering, search, and sorting; product quick views with variations and structured spec fields; a cart drawer with coupon and free-shipping threshold logic; and a validated checkout with an order summary and confirmation state. In production this maps to WooCommerce for commerce logic, Elementor Pro for templates, and ACF so specs and badges are editable without code.

**Decisions worth noting:**

- Flat-color SVG product art instead of stock photography — the page stays fast, consistent, and legally clean to share.
- Free-shipping progress hint in the cart, because threshold feedback is what turns a $68 cart into a $75+ order.
- Checkout validation that points to the exact field, keeps the summary visible, and never clears the shopper's input on error.
- Full keyboard support for modal and drawer, since a store that excludes keyboard shoppers excludes customers.

**Result:** a linkable, clickable proof of store-building skill that I fully own — ready to send to Fiverr buyers, employers, and direct clients.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, features, shop, build notes, checkout, confirmation, modal, drawer |
| `styles.css` | Flat-color design system, responsive grid, focus states, reduced-motion rules |
| `script.js` | Product data, SVG art, filtering/search/sort, cart, coupon, shipping, checkout validation |
| `README.md` | This case study |
