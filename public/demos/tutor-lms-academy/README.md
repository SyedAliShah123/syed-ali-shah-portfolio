# SkillForge Academy — Tutor LMS Demo

> **Honest demo label:** SkillForge Academy is a fictional brand. This is a
> self-initiated demo build by **Syed Ali Shah**, created to demonstrate LMS
> platform skills for his portfolio. It is **not client work**, and its
> courses, instructors, and prices are illustrative demo content — no real
> students, ratings, or sales are claimed anywhere in this project.

## Case study

### Goal

Show, with a working product instead of screenshots, what a modern online
course platform feels like for students: discovering a course, previewing its
curriculum, enrolling, and tracking progress in a personal dashboard. The demo
mirrors the student experience of a Tutor LMS site so a client or employer can
click through the exact flow their learners would use.

### Production stack this demo represents

In production, this platform would be built with:

- **WordPress** — core CMS and user accounts
- **Tutor LMS Pro** — courses, curriculum builder, student dashboard,
  quizzes, certificates, and progress tracking
- **Elementor Pro** — marketing pages, course landing pages, and layout design
- **ACF (Advanced Custom Fields)** — structured course data such as outcomes,
  prerequisites, and instructor profiles
- **WooCommerce** — course sales, checkout, coupons, and order management

This demo itself is a dependency-free static simulation (HTML, CSS, vanilla
JavaScript) so it can be previewed anywhere without a server or database.

### Features demonstrated

- **Course catalog** — 6 courses with live search plus category and level
  filters, with an accessible results count and empty state.
- **Course detail modal** — outcomes, duration, level, instructor, price, and
  a keyboard-friendly curriculum accordion (3 modules × 3 lessons per course).
- **Demo enroll flow** — one click adds a course to the student dashboard,
  with a confirmation toast; no fake checkout or payment data is collected.
- **Student dashboard ("My Learning")** — enrolled courses, per-course
  progress bars, "up next" lesson, and a lesson checklist. Marking lessons
  complete updates progress everywhere instantly.
- **Persistence** — enrollments and lesson progress are saved in
  `localStorage`, so progress survives page reloads on the same browser.
  A "Reset demo data" button clears it. One course is pre-enrolled with
  partial progress so the dashboard is meaningful on first visit.
- **Instructor/benefits section and FAQ** — including a plain-language
  explanation of the production stack.
- **Accessibility** — semantic landmarks, skip link, labeled controls,
  `aria-expanded` accordions, progressbar roles, visible focus states,
  native `<dialog>` modal with Escape/backdrop close and focus restore, and
  `prefers-reduced-motion` support.
- **Design** — flat deep-purple/lavender palette matching the portfolio
  brand, no gradients or glassmorphism, CSS/SVG visuals only (no stock
  images, no external fonts or CDNs), fully responsive.

### How to run

No build step or dependencies. Either:

1. Open `index.html` directly in a browser, or
2. Serve the folder locally for the closest-to-production feel:

   ```bash
   cd tutor-lms-academy
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

Try this flow: search the catalog for "WooCommerce" → open **Details** →
expand the curriculum modules → **Enroll now** → scroll to **My Learning** →
tick off lessons and watch the progress bar move → reload the page and see
your progress persist.

### Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, catalog, dashboard, benefits, FAQ, modal |
| `styles.css` | Flat-color design system, responsive layout, reduced-motion rules |
| `script.js` | Course data, filtering/search, modal, enroll flow, dashboard, localStorage state |
| `README.md` | This case-study document |

## Suggested portfolio card

**Title:** SkillForge Academy — Online Course Platform (Tutor LMS Demo)

**Description:** A working simulation of a Tutor LMS academy: searchable
course catalog, curriculum previews, one-click enrollment, and a student
dashboard with persistent lesson progress. Built to demonstrate the WordPress
+ Tutor LMS Pro + Elementor Pro + ACF + WooCommerce stack I use for real
course platforms. Self-initiated demo — fictional brand, not client work.

**Tags:** WordPress · Tutor LMS · Elementor Pro · ACF · WooCommerce · LMS
