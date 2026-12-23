"use strict";

/* SkillForge Academy — Tutor LMS demo simulation.
   All data is fictional demo content. State persists in localStorage. */

const COURSES = [
  {
    id: "wordpress-launchpad",
    title: "WordPress Website Launchpad",
    category: "WordPress",
    level: "Beginner",
    duration: "6.5 hours",
    price: 79,
    banner: "banner-purple",
    avatarClass: "avatar-purple",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="none" stroke="#fff" stroke-width="3"/><path d="M13 15l4.5 15L22 19l4.5 11L31 15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    description: "Go from a blank WordPress install to a launched business website: pages, navigation, contact forms, and a pre-launch quality checklist.",
    instructor: { name: "Maya Chen", role: "WordPress & Elementor instructor", initials: "MC" },
    outcomes: [
      "Set up WordPress with a clean, secure baseline",
      "Plan pages and navigation around visitor goals",
      "Build a homepage with reusable sections",
      "Add contact forms, maps, and social links",
      "Run a pre-launch checklist with confidence",
      "Hand over a site a client can actually edit"
    ],
    modules: [
      { title: "Getting started", lessons: [
        { name: "Setting up your WordPress workspace", time: "12 min" },
        { name: "Choosing a theme and page builder", time: "18 min" },
        { name: "Essential settings most people skip", time: "14 min" }
      ]},
      { title: "Building pages that convert", lessons: [
        { name: "Header, footer & navigation that works", time: "22 min" },
        { name: "Homepage sections, step by step", time: "34 min" },
        { name: "Service and about pages that build trust", time: "26 min" }
      ]},
      { title: "Launch with confidence", lessons: [
        { name: "Contact forms and lead capture", time: "20 min" },
        { name: "Mobile checks and final polish", time: "24 min" },
        { name: "The pre-launch quality checklist", time: "16 min" }
      ]}
    ]
  },
  {
    id: "elementor-design-systems",
    title: "Elementor Pro Design Systems",
    category: "WordPress",
    level: "Intermediate",
    duration: "8 hours",
    price: 99,
    banner: "banner-deep",
    avatarClass: "avatar-purple",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="3" fill="#fff"/><rect x="26" y="8" width="14" height="14" rx="3" fill="#c9b8ff"/><rect x="8" y="26" width="14" height="14" rx="3" fill="#ffb454"/><rect x="26" y="26" width="14" height="14" rx="7" fill="#fff"/></svg>',
    description: "Stop rebuilding the same sections on every project. Build global styles, reusable templates, and dynamic ACF-driven layouts in Elementor Pro.",
    instructor: { name: "Maya Chen", role: "WordPress & Elementor instructor", initials: "MC" },
    outcomes: [
      "Define global colors, fonts, and spacing rules",
      "Build header, footer, and archive templates once",
      "Create reusable section libraries for client work",
      "Drive layouts with ACF custom fields",
      "Design responsive breakpoints without chaos",
      "Keep a design system maintainable over time"
    ],
    modules: [
      { title: "System foundations", lessons: [
        { name: "Auditing a design before you build", time: "20 min" },
        { name: "Global styles: color, type, and spacing", time: "28 min" },
        { name: "Buttons, forms, and component states", time: "24 min" }
      ]},
      { title: "Templates and dynamic content", lessons: [
        { name: "Theme Builder: headers, footers, archives", time: "32 min" },
        { name: "ACF fields for structured content", time: "30 min" },
        { name: "Dynamic listings and detail pages", time: "36 min" }
      ]},
      { title: "Shipping a system", lessons: [
        { name: "Responsive rules that scale", time: "26 min" },
        { name: "Reusable kits for future projects", time: "22 min" },
        { name: "Documenting the system for clients", time: "18 min" }
      ]}
    ]
  },
  {
    id: "woocommerce-store-builder",
    title: "WooCommerce Store Builder",
    category: "eCommerce",
    level: "Intermediate",
    duration: "7 hours",
    price: 119,
    banner: "banner-coral",
    avatarClass: "avatar-coral",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 12h5l4 22h20l4-16H15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="40" r="3" fill="#fff"/><circle cx="34" cy="40" r="3" fill="#fff"/></svg>',
    description: "Plan, build, and launch a WooCommerce store: products, payments, shipping, checkout polish, and the settings that prevent support tickets.",
    instructor: { name: "David Osei", role: "WooCommerce & Shopify instructor", initials: "DO" },
    outcomes: [
      "Structure products, categories, and attributes",
      "Configure payments, taxes, and shipping zones",
      "Design product pages that answer objections",
      "Simplify checkout to reduce drop-off",
      "Set up order emails and store policies",
      "Test a full purchase before launch day"
    ],
    modules: [
      { title: "Store foundations", lessons: [
        { name: "Planning your catalog structure", time: "20 min" },
        { name: "Products, variations, and attributes", time: "34 min" },
        { name: "Payments, taxes, and shipping setup", time: "30 min" }
      ]},
      { title: "Selling pages", lessons: [
        { name: "Shop and category page design", time: "28 min" },
        { name: "Product pages that convert", time: "32 min" },
        { name: "Cart and checkout optimization", time: "26 min" }
      ]},
      { title: "Launch and operate", lessons: [
        { name: "Order emails and customer accounts", time: "22 min" },
        { name: "Coupons, sales, and promotions", time: "20 min" },
        { name: "Pre-launch store testing checklist", time: "18 min" }
      ]}
    ]
  },
  {
    id: "tutor-lms-course-creator",
    title: "Tutor LMS Course Creator",
    category: "LMS",
    level: "Beginner",
    duration: "5 hours",
    price: 89,
    banner: "banner-plum",
    avatarClass: "avatar-plum",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 10 6 18l18 8 14-6.2V32h4V18L24 10Z" fill="#fff"/><path d="M14 24.5V33c0 3 4.5 5.5 10 5.5s10-2.5 10-5.5v-8.5l-10 4.4-10-4.4Z" fill="#e6dcff"/></svg>',
    description: "Turn your expertise into an online course platform with Tutor LMS: curriculum design, student dashboards, quizzes, and selling access with WooCommerce.",
    instructor: { name: "Sara Rahman", role: "Performance & accessibility instructor", initials: "SR" },
    outcomes: [
      "Outline a course students actually finish",
      "Build modules, lessons, and quizzes in Tutor LMS",
      "Configure the student dashboard experience",
      "Sell course access through WooCommerce",
      "Add certificates and completion rules",
      "Launch with a simple enrollment funnel"
    ],
    modules: [
      { title: "Course planning", lessons: [
        { name: "Choosing a course topic that sells", time: "18 min" },
        { name: "Outlining modules and lesson outcomes", time: "24 min" },
        { name: "Recording lessons without a studio", time: "20 min" }
      ]},
      { title: "Building with Tutor LMS", lessons: [
        { name: "Installing and configuring Tutor LMS", time: "26 min" },
        { name: "Lessons, quizzes, and assignments", time: "34 min" },
        { name: "Student dashboard and progress tracking", time: "22 min" }
      ]},
      { title: "Selling and launching", lessons: [
        { name: "Connecting WooCommerce for course sales", time: "28 min" },
        { name: "Certificates and completion settings", time: "16 min" },
        { name: "Your first enrollment campaign", time: "24 min" }
      ]}
    ]
  },
  {
    id: "shopify-theme-customization",
    title: "Shopify Theme Customization",
    category: "Shopify",
    level: "Intermediate",
    duration: "6 hours",
    price: 109,
    banner: "banner-teal",
    avatarClass: "avatar-teal",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 16h20l-2 24H16L14 16Z" fill="#fff"/><path d="M18 16a6 6 0 0 1 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="28" r="4" fill="#0e9f8a"/></svg>',
    description: "Customize Shopify themes with sections merchants can edit themselves: Liquid basics, schema settings, metafields, and conversion-focused product pages.",
    instructor: { name: "David Osei", role: "WooCommerce & Shopify instructor", initials: "DO" },
    outcomes: [
      "Read and edit a Shopify theme safely",
      "Build custom sections with schema settings",
      "Use metafields for rich product data",
      "Improve product pages for conversion",
      "Style with CSS without breaking updates",
      "Hand over a store merchants can manage"
    ],
    modules: [
      { title: "Theme essentials", lessons: [
        { name: "How Shopify themes are structured", time: "22 min" },
        { name: "Liquid fundamentals for builders", time: "32 min" },
        { name: "Working safely with theme copies", time: "14 min" }
      ]},
      { title: "Custom sections", lessons: [
        { name: "Building an editable hero section", time: "30 min" },
        { name: "Schema settings merchants understand", time: "26 min" },
        { name: "Metafields for product storytelling", time: "28 min" }
      ]},
      { title: "Store polish", lessons: [
        { name: "Product page conversion upgrades", time: "30 min" },
        { name: "Navigation, search, and collections", time: "24 min" },
        { name: "Pre-launch Shopify checklist", time: "16 min" }
      ]}
    ]
  },
  {
    id: "speed-accessibility-lab",
    title: "Website Speed & Accessibility Lab",
    category: "Performance",
    level: "Advanced",
    duration: "4.5 hours",
    price: 129,
    banner: "banner-amber",
    avatarClass: "avatar-amber",
    icon: '<svg class="card-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M26 4 12 27h9l-3 17 16-24h-10l2-16Z" fill="#fff"/></svg>',
    description: "Diagnose slow, hard-to-use websites and fix them systematically: Core Web Vitals, image strategy, caching, keyboard access, and contrast.",
    instructor: { name: "Sara Rahman", role: "Performance & accessibility instructor", initials: "SR" },
    outcomes: [
      "Read PageSpeed and Lighthouse reports correctly",
      "Fix the biggest LCP and CLS offenders",
      "Build an image and font loading strategy",
      "Configure caching without breaking layouts",
      "Test keyboard navigation and focus states",
      "Meet contrast and heading-structure basics"
    ],
    modules: [
      { title: "Measure first", lessons: [
        { name: "Core Web Vitals in plain language", time: "20 min" },
        { name: "Running a repeatable site audit", time: "24 min" },
        { name: "Prioritizing fixes by impact", time: "16 min" }
      ]},
      { title: "Speed fixes", lessons: [
        { name: "Images: sizing, formats, lazy loading", time: "28 min" },
        { name: "Fonts, scripts, and render blocking", time: "30 min" },
        { name: "Caching and hosting configuration", time: "26 min" }
      ]},
      { title: "Accessibility fixes", lessons: [
        { name: "Keyboard access and visible focus", time: "24 min" },
        { name: "Contrast, labels, and heading order", time: "22 min" },
        { name: "Verifying fixes and reporting results", time: "18 min" }
      ]}
    ]
  }
];

const STORAGE_KEY = "skillforge-academy-demo-v1";

/* ---------- State ---------- */
function defaultState() {
  // Seed one in-progress enrollment so the dashboard is meaningful on first visit.
  return {
    enrolled: ["wordpress-launchpad"],
    completed: {
      "wordpress-launchpad": [
        "wordpress-launchpad-m0-l0",
        "wordpress-launchpad-m0-l1",
        "wordpress-launchpad-m0-l2",
        "wordpress-launchpad-m1-l0"
      ]
    },
    selected: "wordpress-launchpad"
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.enrolled) || typeof parsed.completed !== "object") {
      return defaultState();
    }
    return {
      enrolled: parsed.enrolled.filter((id) => COURSES.some((c) => c.id === id)),
      completed: parsed.completed || {},
      selected: parsed.selected || null
    };
  } catch (err) {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* Storage unavailable (private mode etc.) — demo still works in-memory. */
  }
}

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function courseById(id) {
  return COURSES.find((c) => c.id === id);
}

function lessonId(courseId, moduleIndex, lessonIndex) {
  return courseId + "-m" + moduleIndex + "-l" + lessonIndex;
}

function allLessons(course) {
  const list = [];
  course.modules.forEach((mod, mi) => {
    mod.lessons.forEach((lesson, li) => {
      list.push({ id: lessonId(course.id, mi, li), name: lesson.name, time: lesson.time, module: mod.title });
    });
  });
  return list;
}

function isEnrolled(courseId) {
  return state.enrolled.includes(courseId);
}

function completedSet(courseId) {
  return new Set(state.completed[courseId] || []);
}

function progressFor(course) {
  const total = allLessons(course).length;
  const done = completedSet(course.id).size;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, pct };
}

function nextLesson(course) {
  const done = completedSet(course.id);
  return allLessons(course).find((l) => !done.has(l.id)) || null;
}

const ICONS = {
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  lessons: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1V4Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 19a1 1 0 0 1 1-1h13" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  check: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5 8.2 14.5 16 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevron: '<svg class="acc-chevron" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

let toastTimer = null;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3400);
}

/* ---------- Catalog ---------- */
function populateCategories() {
  const select = $("#categorySelect");
  const categories = [...new Set(COURSES.map((c) => c.category))];
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function filteredCourses() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const category = $("#categorySelect").value;
  const level = $("#levelSelect").value;
  return COURSES.filter((course) => {
    if (category !== "all" && course.category !== category) return false;
    if (level !== "all" && course.level !== level) return false;
    if (query) {
      const haystack = (course.title + " " + course.category + " " + course.description + " " + course.instructor.name).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

function courseCardHtml(course) {
  const enrolled = isEnrolled(course.id);
  const lessons = allLessons(course).length;
  const action = enrolled
    ? '<span class="enrolled-tag">' + ICONS.check.replace('viewBox="0 0 20 20"', 'viewBox="0 0 20 20" width="14" height="14"') + ' Enrolled</span>'
    : '<button type="button" class="btn btn-primary btn-small" data-enroll="' + course.id + '">Enroll</button>';
  return (
    '<article class="course-card">' +
      '<div class="card-banner ' + course.banner + '">' + course.icon +
        '<span class="card-category">' + escapeHtml(course.category) + "</span>" +
      "</div>" +
      '<div class="card-body">' +
        "<h3>" + escapeHtml(course.title) + "</h3>" +
        '<p class="card-desc">' + escapeHtml(course.description) + "</p>" +
        '<div class="card-meta">' +
          "<span>" + ICONS.clock + escapeHtml(course.duration) + "</span>" +
          "<span>" + ICONS.lessons + lessons + " lessons</span>" +
          '<span class="level-chip level-' + course.level.toLowerCase() + '">' + escapeHtml(course.level) + "</span>" +
        "</div>" +
        '<div class="card-instructor">' +
          '<span class="avatar ' + course.avatarClass + '" aria-hidden="true">' + escapeHtml(course.instructor.initials) + "</span>" +
          "<div>" + escapeHtml(course.instructor.name) + "<small>" + escapeHtml(course.instructor.role) + "</small></div>" +
        "</div>" +
        '<div class="card-footer">' +
          '<div class="card-price">$' + course.price + "<small>one-time · demo price</small></div>" +
          '<div class="card-actions">' +
            '<button type="button" class="btn btn-ghost btn-small" data-details="' + course.id + '">Details</button>' +
            action +
          "</div>" +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function renderCatalog() {
  const list = filteredCourses();
  const grid = $("#courseGrid");
  grid.innerHTML = list.map(courseCardHtml).join("");
  $("#catalogEmpty").hidden = list.length !== 0;
  $("#resultsCount").textContent =
    list.length === COURSES.length
      ? "Showing all " + COURSES.length + " courses"
      : "Showing " + list.length + " of " + COURSES.length + " courses";
}

function resetFilters() {
  $("#searchInput").value = "";
  $("#categorySelect").value = "all";
  $("#levelSelect").value = "all";
  renderCatalog();
}

/* ---------- Course modal ---------- */
let modalCourseId = null;
let lastFocusedElement = null;

function lessonRowHtml(course, moduleIndex, lesson, lessonIndex) {
  const id = lessonId(course.id, moduleIndex, lessonIndex);
  const enrolled = isEnrolled(course.id);
  const done = completedSet(course.id).has(id);
  if (!enrolled) {
    return (
      '<li class="lesson-item"><label style="cursor:default">' +
        '<span aria-hidden="true">' + (done ? "✓" : "▸") + "</span>" +
        '<span class="lesson-name">' + escapeHtml(lesson.name) + "</span>" +
        '<span class="lesson-time">' + escapeHtml(lesson.time) + "</span>" +
      "</label></li>"
    );
  }
  return (
    '<li class="lesson-item' + (done ? " done" : "") + '">' +
      "<label>" +
        '<input type="checkbox" data-lesson-toggle="' + course.id + '" value="' + id + '"' + (done ? " checked" : "") + " />" +
        '<span class="lesson-name">' + escapeHtml(lesson.name) + "</span>" +
        '<span class="lesson-time">' + escapeHtml(lesson.time) + "</span>" +
      "</label>" +
    "</li>"
  );
}

function curriculumHtml(course, idPrefix) {
  return course.modules.map((mod, mi) => {
    const panelId = idPrefix + "-panel-" + mi;
    const btnId = idPrefix + "-btn-" + mi;
    const expanded = mi === 0;
    const lessons = mod.lessons.map((lesson, li) => lessonRowHtml(course, mi, lesson, li)).join("");
    return (
      '<div class="accordion-item">' +
        '<button type="button" class="accordion-btn" id="' + btnId + '" aria-expanded="' + expanded + '" aria-controls="' + panelId + '" data-accordion="' + panelId + '">' +
          "<span>Module " + (mi + 1) + ": " + escapeHtml(mod.title) + "</span>" +
          '<span class="acc-meta">' + mod.lessons.length + " lessons</span>" +
          ICONS.chevron +
        "</button>" +
        '<div class="accordion-panel" id="' + panelId + '" role="region" aria-labelledby="' + btnId + '"' + (expanded ? "" : " hidden") + ">" +
          '<ul class="lesson-list">' + lessons + "</ul>" +
        "</div>" +
      "</div>"
    );
  }).join("");
}

function openCourseModal(courseId) {
  const course = courseById(courseId);
  if (!course) return;
  modalCourseId = courseId;
  lastFocusedElement = document.activeElement;

  const enrolled = isEnrolled(course.id);
  const progress = progressFor(course);
  const lessons = allLessons(course).length;

  const outcomes = course.outcomes.map((o) => "<li>" + ICONS.check + "<span>" + escapeHtml(o) + "</span></li>").join("");

  const cta = enrolled
    ? '<div><p class="modal-progress-note">You are enrolled · ' + progress.done + " of " + progress.total + " lessons complete (" + progress.pct + '%)</p></div>' +
      '<button type="button" class="btn btn-primary" data-goto-dashboard="' + course.id + '">Continue in My Learning</button>'
    : '<div class="modal-price">$' + course.price + "<small>one-time payment · demo checkout</small></div>" +
      '<button type="button" class="btn btn-primary" data-enroll="' + course.id + '">Enroll now</button>';

  $("#modalContent").innerHTML =
    '<div class="modal-banner ' + course.banner + '">' +
      '<span class="card-category">' + escapeHtml(course.category) + " · " + escapeHtml(course.level) + "</span>" +
      '<h2 id="modalTitle">' + escapeHtml(course.title) + "</h2>" +
      "<p>" + escapeHtml(course.description) + "</p>" +
      '<button type="button" class="modal-close" data-close-modal aria-label="Close course details">✕</button>' +
    "</div>" +
    '<div class="modal-body">' +
      '<dl class="modal-meta">' +
        "<div><dt>Duration</dt><dd>" + escapeHtml(course.duration) + "</dd></div>" +
        "<div><dt>Lessons</dt><dd>" + lessons + " lessons</dd></div>" +
        "<div><dt>Level</dt><dd>" + escapeHtml(course.level) + "</dd></div>" +
        "<div><dt>Access</dt><dd>Self-paced</dd></div>" +
      "</dl>" +
      '<h3 class="modal-section-title">What you will learn</h3>' +
      '<ul class="outcomes">' + outcomes + "</ul>" +
      '<h3 class="modal-section-title">Curriculum</h3>' +
      (enrolled ? '<p class="section-sub" style="margin-bottom:1rem">Tick lessons off as you complete them — your dashboard progress updates instantly.</p>' : "") +
      '<div class="accordion">' + curriculumHtml(course, "modal-" + course.id) + "</div>" +
      '<h3 class="modal-section-title">Your instructor</h3>' +
      '<div class="modal-instructor">' +
        '<span class="avatar ' + course.avatarClass + '" aria-hidden="true">' + escapeHtml(course.instructor.initials) + "</span>" +
        "<div><strong>" + escapeHtml(course.instructor.name) + "</strong><span>" + escapeHtml(course.instructor.role) + " · illustrative demo profile</span></div>" +
      "</div>" +
      '<div class="modal-cta">' + cta + "</div>" +
    "</div>";

  const modal = $("#courseModal");
  if (!modal.open) modal.showModal();
  const closeBtn = modal.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.focus();
}

function closeCourseModal() {
  const modal = $("#courseModal");
  if (modal.open) modal.close();
  modalCourseId = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* ---------- Enrollment & progress ---------- */
function enroll(courseId) {
  const course = courseById(courseId);
  if (!course || isEnrolled(courseId)) return;
  state.enrolled.push(courseId);
  if (!state.completed[courseId]) state.completed[courseId] = [];
  state.selected = courseId;
  saveState();
  renderCatalog();
  renderDashboard();
  showToast("Enrolled in “" + course.title + "” — find it in My Learning.");
  if (modalCourseId === courseId) openCourseModal(courseId);
}

function toggleLesson(courseId, id, checked) {
  const set = completedSet(courseId);
  if (checked) set.add(id); else set.delete(id);
  state.completed[courseId] = [...set];
  saveState();
  renderDashboard();
  const course = courseById(courseId);
  const progress = progressFor(course);
  if (checked && progress.pct === 100) {
    showToast("Course complete — nice work finishing “" + course.title + "”!");
  }
  // Refresh modal progress note without losing scroll position of the page.
  if (modalCourseId === courseId && $("#courseModal").open) {
    const note = $("#courseModal .modal-progress-note");
    if (note) {
      note.textContent = "You are enrolled · " + progress.done + " of " + progress.total + " lessons complete (" + progress.pct + "%)";
    }
  }
}

/* ---------- Dashboard ---------- */
function dashboardCardHtml(course) {
  const progress = progressFor(course);
  const next = nextLesson(course);
  const selected = state.selected === course.id;
  const nextHtml = next
    ? '<p class="dash-next">Up next: <strong>' + escapeHtml(next.name) + "</strong> · " + escapeHtml(next.time) + "</p>"
    : '<span class="complete-tag">✓ Course complete</span>';
  return (
    '<article class="dash-card' + (selected ? " selected" : "") + '">' +
      '<span class="level-chip level-' + course.level.toLowerCase() + '" style="align-self:flex-start">' + escapeHtml(course.category) + " · " + escapeHtml(course.level) + "</span>" +
      "<h3>" + escapeHtml(course.title) + "</h3>" +
      nextHtml +
      '<div class="progress-row">' +
        '<div class="progress-bar' + (progress.pct === 100 ? " complete" : "") + '" role="progressbar" aria-valuenow="' + progress.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progress in ' + escapeHtml(course.title) + '"><i style="width:' + progress.pct + '%"></i></div>' +
        '<span class="progress-pct">' + progress.pct + "%</span>" +
      "</div>" +
      '<p class="dash-next">' + progress.done + " of " + progress.total + " lessons complete</p>" +
      '<div class="dash-actions">' +
        '<button type="button" class="btn btn-primary btn-small" data-continue="' + course.id + '">' + (progress.pct === 100 ? "Review lessons" : "Continue learning") + "</button>" +
        '<button type="button" class="btn btn-ghost btn-small" data-details="' + course.id + '">Details</button>' +
      "</div>" +
    "</article>"
  );
}

function lessonPanelHtml(course) {
  const progress = progressFor(course);
  const modules = course.modules.map((mod, mi) => {
    const lessons = mod.lessons.map((lesson, li) => lessonRowHtml(course, mi, lesson, li)).join("");
    return (
      '<div class="module-block">' +
        '<p class="module-title">Module ' + (mi + 1) + ": " + escapeHtml(mod.title) + "</p>" +
        '<ul class="lesson-list">' + lessons + "</ul>" +
      "</div>"
    );
  }).join("");
  return (
    '<div class="lesson-panel" id="lessonPanel">' +
      '<div class="lesson-panel-head">' +
        "<div><h3>" + escapeHtml(course.title) + "</h3>" +
        "<p>Tick lessons off as you finish them. Progress is saved automatically in this browser.</p></div>" +
        '<div class="progress-row" style="min-width:220px">' +
          '<div class="progress-bar' + (progress.pct === 100 ? " complete" : "") + '" role="progressbar" aria-valuenow="' + progress.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Overall progress"><i style="width:' + progress.pct + '%"></i></div>' +
          '<span class="progress-pct">' + progress.pct + "%</span>" +
        "</div>" +
      "</div>" +
      modules +
    "</div>"
  );
}

function renderDashboard() {
  const container = $("#dashboardContent");
  const summary = $("#dashboardSummary");
  const enrolledCourses = state.enrolled.map(courseById).filter(Boolean);

  if (enrolledCourses.length === 0) {
    summary.innerHTML = "";
    container.innerHTML =
      '<div class="dashboard-empty">' +
        "<h3>No courses yet</h3>" +
        "<p>Enroll in a course from the catalog and it will appear here with your progress, ready whenever you are.</p>" +
        '<a class="btn btn-primary" href="#catalog">Browse courses</a>' +
      "</div>" +
      '<div class="dashboard-tools"><button type="button" class="btn btn-small btn-danger-ghost" data-reset-demo>Reset demo data</button></div>';
    return;
  }

  if (!state.selected || !isEnrolled(state.selected)) {
    state.selected = enrolledCourses[0].id;
  }

  const totalLessons = enrolledCourses.reduce((sum, c) => sum + progressFor(c).total, 0);
  const doneLessons = enrolledCourses.reduce((sum, c) => sum + progressFor(c).done, 0);
  const completedCourses = enrolledCourses.filter((c) => progressFor(c).pct === 100).length;

  summary.innerHTML =
    '<span class="summary-chip"><strong>' + enrolledCourses.length + "</strong> enrolled</span>" +
    '<span class="summary-chip"><strong>' + doneLessons + "/" + totalLessons + "</strong> lessons done</span>" +
    '<span class="summary-chip"><strong>' + completedCourses + "</strong> completed</span>";

  const selectedCourse = courseById(state.selected);
  container.innerHTML =
    '<div class="dashboard-grid">' + enrolledCourses.map(dashboardCardHtml).join("") + "</div>" +
    (selectedCourse ? lessonPanelHtml(selectedCourse) : "") +
    '<div class="dashboard-tools"><button type="button" class="btn btn-small btn-danger-ghost" data-reset-demo>Reset demo data</button></div>';
}

function resetDemo() {
  state = { enrolled: [], completed: {}, selected: null };
  saveState();
  renderCatalog();
  renderDashboard();
  showToast("Demo data cleared. Enroll in a course to start again.");
}

/* ---------- Events ---------- */
function init() {
  populateCategories();
  renderCatalog();
  renderDashboard();

  $("#searchInput").addEventListener("input", renderCatalog);
  $("#categorySelect").addEventListener("change", renderCatalog);
  $("#levelSelect").addEventListener("change", renderCatalog);
  $("#resetFilters").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);
  $("#filters").addEventListener("submit", (e) => e.preventDefault());

  document.addEventListener("click", (event) => {
    const enrollBtn = event.target.closest("[data-enroll]");
    if (enrollBtn) { enroll(enrollBtn.dataset.enroll); return; }

    const detailsBtn = event.target.closest("[data-details]");
    if (detailsBtn) { openCourseModal(detailsBtn.dataset.details); return; }

    const continueBtn = event.target.closest("[data-continue]");
    if (continueBtn) {
      state.selected = continueBtn.dataset.continue;
      saveState();
      renderDashboard();
      const panel = $("#lessonPanel");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const gotoBtn = event.target.closest("[data-goto-dashboard]");
    if (gotoBtn) {
      state.selected = gotoBtn.dataset.gotoDashboard;
      saveState();
      renderDashboard();
      closeCourseModal();
      document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const accordionBtn = event.target.closest("[data-accordion]");
    if (accordionBtn) {
      const panel = document.getElementById(accordionBtn.dataset.accordion);
      const expanded = accordionBtn.getAttribute("aria-expanded") === "true";
      accordionBtn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      return;
    }

    if (event.target.closest("[data-close-modal]")) { closeCourseModal(); return; }
    if (event.target.closest("[data-reset-demo]")) { resetDemo(); return; }
  });

  document.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-lesson-toggle]");
    if (checkbox) {
      toggleLesson(checkbox.dataset.lessonToggle, checkbox.value, checkbox.checked);
      // Sync the same lesson checkbox if it exists in both modal and dashboard.
      document.querySelectorAll('[data-lesson-toggle="' + checkbox.dataset.lessonToggle + '"][value="' + checkbox.value + '"]').forEach((box) => {
        box.checked = checkbox.checked;
        const item = box.closest(".lesson-item");
        if (item) item.classList.toggle("done", checkbox.checked);
      });
    }
  });

  const modal = $("#courseModal");
  // Close when clicking the backdrop.
  modal.addEventListener("click", (event) => {
    const rect = modal.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeCourseModal();
  });
  modal.addEventListener("cancel", () => { modalCourseId = null; });
}

document.addEventListener("DOMContentLoaded", init);
