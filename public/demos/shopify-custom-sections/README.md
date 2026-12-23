# Verdana Skin — Shopify Custom Sections Demo

> **Self-initiated demo build by Syed Ali Shah.** Verdana Skin is a fictional
> skincare brand created for this portfolio piece. This is not client work —
> there are no real products, orders, customers or sales figures. The point of
> the demo is to show, interactively, what merchant-editable Shopify sections
> feel like from both sides of the theme editor.

## The idea

Most Shopify stores don't need a developer for everyday changes — they need
sections built with the right settings exposed. This demo pairs a polished
storefront with a **theme editor simulator**: change the announcement text,
hero heading, button label, background color, section visibility, spacing or
products-per-row in the left panel and the storefront updates live, exactly as
it would in **Online Store → Themes → Customize**.

Every simulator control maps to a real `{% schema %}` setting in the Liquid
files in [`sections/`](sections/), so the demo doubles as installable theme
code.

## What's in the storefront

- **Announcement bar** — text and visibility controlled from the editor panel
- **Hero section** — editable heading, button label, background color swatches
  (sage / sand / clay / forest), centered-text toggle, CSS/SVG product visual
- **Benefits strip** — shipping, returns, refill program, carbon-neutral delivery
- **Featured collection** — four products with badges, notes and "from" pricing;
  products-per-row is an editor setting
- **Quick add with variant selection** — size/refill variants each with their
  own price, quantity stepper, live line total
- **Cart drawer** — line items with quantity controls and remove, subtotal,
  free-shipping progress bar toward the $75 threshold
- **The Ritual** — three-step routine section
- **FAQ accordion** — keyboard-friendly, one panel open at a time; each
  question is a theme-editor *block* in the Liquid version
- **Newsletter section** — validated signup form with inline feedback
- **Footer** — carries the honest demo label

## Stack

- **Shopify** (Online Store 2.0) with the **Dawn** theme as the base
- **Liquid** custom sections with `{% schema %}` settings and blocks
- **Metafields** for merchandising (`custom.badge`, `custom.card_note`) so
  badges and card notes are edited in the product admin, not in code
- Vanilla CSS/JS in the static demo — no frameworks, no CDNs, no web fonts,
  no stock images (all product visuals are inline SVG)
- In a live theme, cart actions use Shopify's **Ajax Cart API**
  (`/cart/add.js`, `/cart/change.js`) and the cart drawer / quick-add modal
  re-render through the **Section Rendering API**

## The Liquid sections

| File | What it does | Key settings |
| --- | --- | --- |
| [`sections/custom-hero.liquid`](sections/custom-hero.liquid) | Hero with eyebrow, heading, richtext subheading, two buttons, optional image | text, richtext, url, image_picker, color ×2, checkbox, range padding |
| [`sections/featured-collection-custom.liquid`](sections/featured-collection-custom.liquid) | Product grid from a chosen collection, metafield badges/notes, quick add (variant modal or direct form) | collection, range, select, checkbox, range padding |
| [`sections/faq-accordion.liquid`](sections/faq-accordion.liquid) | Accessible accordion; each Q&A is a reorderable block | text, richtext, checkbox, range padding + blocks |

### Installing in a real Dawn-based theme

1. Copy the `.liquid` files into your theme's `sections/` folder
   (via **Online Store → Themes → Edit code**, or Shopify CLI:
   `shopify theme push`).
2. Styles are scoped inside each section file, so they work as-is. For a
   production theme you can optionally extract each `<style>` block into an
   asset file (`assets/custom-hero.css`, etc.) and load it with
   `{{ 'custom-hero.css' | asset_url | stylesheet_tag }}`.
3. Open **Themes → Customize → Add section** and pick *Custom hero*,
   *Featured collection (custom)* or *FAQ accordion*.
4. For badges/notes, add product metafield definitions `custom.badge`
   (single-line text) and `custom.card_note` (single-line text) under
   **Settings → Custom data**, then fill them per product.
5. Quick add for multi-variant products uses Dawn's `<quick-add-modal>`
   component and the `quick-add` section; keep those in the theme, or swap in
   your own modal snippet.

## Accessibility & quality notes

- Semantic landmarks, skip link, labelled controls, `aria-expanded` /
  `aria-controls` on the accordion, focus-trapped dialogs with `Esc` to close
  and focus returned to the trigger
- Visible focus states, sufficient contrast on flat color pairs
- `prefers-reduced-motion` respected; layout is fully responsive
  (editor panel stacks above the storefront on small screens and can be hidden)
- No gradients or glassmorphism — flat color, strong serif display type

## Preview

Static demo — no build step:

```bash
cd shopify-custom-sections
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Suggested portfolio card

**Title:** Shopify Custom Sections — Merchant-Editable Storefront

**Description:** A self-initiated demo store ("Verdana Skin") built to show
how custom Dawn sections put everyday changes in the merchant's hands: edit
the hero, announcement bar, spacing and section visibility in a live theme
editor simulator, then browse the matching Liquid sections with full
`{% schema %}` settings, metafield-driven product badges, quick add with
variant selection and a cart drawer with free-shipping progress.

**Tags:** Shopify · Dawn · Liquid · Custom Sections · Metafields · Theme Editor UX

---

*Self-initiated demo build by Syed Ali Shah — fictional brand, not client work.*
