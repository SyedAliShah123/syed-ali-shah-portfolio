# Northbeam Studio — Figma to WordPress Demo

**Self-initiated demo build by Syed Ali Shah.** Northbeam Studio is a fictional
architecture/interior studio brand created for this demonstration. This is **not
client work** — no real projects, clients, testimonials, or results are
represented. It exists to prove the Figma-to-WordPress conversion process with
something clickable and verifiable.

## Case study

### The goal

Show, interactively, what happens between a Figma file and a live WordPress
site: the design frame with its specs on one side, the responsive build on the
other, and the quality checklist that gates handover. A visitor should be able
to drag, switch breakpoints, and tick the checklist — and understand exactly
what they would receive if they sent their own design file.

### The stack (as it would be built for a client)

- **Figma** — source design: desktop (1440), tablet (768), and mobile (390)
  frames, named color/text styles, 8pt spacing grid.
- **WordPress** — the CMS the client logs into.
- **Elementor Pro or Breakdance** — page builder used to reconstruct the
  layout with global colors/fonts and clean section structure.
- **ACF (Advanced Custom Fields)** — services as a repeater, projects as a
  custom post type, FAQs and headlines as editable fields, so the client edits
  content without touching layout.
- This demo itself is hand-written **HTML, CSS, and vanilla JavaScript** with
  inline SVG artwork — no frameworks, CDNs, web fonts, or stock images — so it
  loads instantly and can be dropped into any static host or used as the
  reference build for the WordPress version.

### What's on the page

- **Hero** for the fictional studio, with build-spec chips (grid, frames,
  builder-ready, ACF fields) and flat SVG artwork instead of stock photos.
- **Design vs Build comparison slider** — drag (or use the keyboard-accessible
  range control) to reveal the Figma frame with spec annotations versus the
  live responsive build.
- **Breakpoint switcher** — desktop/tablet/mobile preview frame showing how
  the hero reflows, with the spec for each breakpoint.
- **Services** — four cards, each noting the ACF fields behind it.
- **Selected Spaces** — three fictional project cards showing the custom
  post type + ACF gallery pattern.
- **Process** — design audit → builder structure → ACF editing → responsive QA.
- **Conversion checklist** — interactive quality gate: pixel-perfect spacing,
  Elementor/Breakdance-ready structure, ACF fields, responsive breakpoints,
  accessibility, performance — with a live handover-readiness meter.
- **What You Receive** — trust section with no invented testimonials: what the
  site owner actually walks away with.
- **FAQ accordion** — what to send, Elementor vs Breakdance, self-editing,
  PSD/XD/HTML sources, and an explicit "is this a real client?" answer: no.
- **Contact CTA** with a demo form (validates input, sends/stores nothing).

### Accessibility & quality details

- Semantic landmarks, skip link, labelled controls, `aria-expanded` /
  `aria-pressed` states, live regions for the breakpoint spec and form status.
- Visible focus states, 44px+ touch targets, mobile navigation.
- `prefers-reduced-motion` respected (smooth scroll and transitions off).
- Flat colors only (deep ink + warm clay on cream) — no gradients or
  glassmorphism; system font stacks, so zero font-loading cost.

## How to run

No build step and no dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder: `python3 -m http.server 8000` then visit
  `http://localhost:8000`.

Files: `index.html` (markup), `styles.css` (all styling), `script.js`
(slider, breakpoint switcher, checklist, accordion, mobile nav, demo form).

## Suggested portfolio card

**Title:** Figma to WordPress — Northbeam Studio Demo Build

**Description:** A self-initiated demo showing a Figma design converted into a
responsive, WordPress-ready landing page. Drag the Design vs Build slider,
switch desktop/tablet/mobile frames, and run the handover checklist:
pixel-perfect spacing, Elementor/Breakdance-ready structure, ACF editable
fields, accessibility, and performance. Fictional brand, real build process —
exactly what a client receives when they send a Figma, PSD, XD, or HTML file.

**Tags:** Figma to WordPress · Elementor Pro · Breakdance · ACF · Responsive ·
Demo build
