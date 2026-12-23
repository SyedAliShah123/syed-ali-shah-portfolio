import { Project, Service, Testimonial, StatItem } from '../types';

export const statsData: StatItem[] = [
  {
    value: 3,
    suffix: '+',
    label: 'Years Experience',
    description: 'Building and maintaining WordPress, Shopify, and Wix Studio websites',
  },
];

export const platformCapabilities = [
  {
    name: 'WordPress',
    sub: 'Elementor Pro, Breakdance, ACF, WooCommerce, Tutor LMS',
    level: 'Core Platform',
    color: '#21759B',
  },
  {
    name: 'Shopify',
    sub: 'Dawn theme, custom Liquid sections, metafields, cart drawer',
    level: 'Core Platform',
    color: '#95BF47',
  },
  {
    name: 'Wix Studio',
    sub: 'CMS collections, dynamic pages, Velo JavaScript',
    level: 'Core Platform',
    color: '#0055FF',
  },
  {
    name: 'Figma / Design',
    sub: 'Extended service — via trusted collaborators, managed by me',
    level: 'Extended Service',
    color: '#A259FF',
  },
  {
    name: 'Webflow',
    sub: 'Extended service — via trusted collaborators, managed by me',
    level: 'Extended Service',
    color: '#146EF5',
  },
  {
    name: 'Squarespace',
    sub: 'Extended service — via trusted collaborators, managed by me',
    level: 'Extended Service',
    color: '#000000',
  },
];

/*
 * Flagship demo builds: self-initiated, fictional brands, fully owned by
 * Syed Ali Shah. Each one is live and clickable under /demos/<slug>/ so
 * visitors can verify the work instead of trusting screenshots.
 */
export const projectsData: Project[] = [
  {
    id: 'figma-to-wordpress',
    category: 'wordpress',
    platform: 'WordPress',
    title: 'Figma to WordPress — Northbeam Studio Demo',
    buildType: 'Self-Initiated Demo Build',
    focusArea: 'Design-to-Build Conversion & Handover QA',
    description:
      'A self-initiated demo showing a Figma design converted into a responsive, WordPress-ready landing page. Drag the Design vs Build slider, switch desktop/tablet/mobile frames, and run the handover checklist. Fictional brand, real build process — exactly what a client receives when they send a Figma, PSD, XD, or HTML file.',
    deliverables: [
      'Design vs Build comparison slider with Figma spec annotations',
      'Desktop (1440), tablet (768), and mobile (390) breakpoint preview frames',
      'Elementor Pro / Breakdance-ready section structure with global styles',
      'ACF editable fields so content changes never touch layout',
      'Interactive conversion checklist: spacing, responsiveness, accessibility, performance',
    ],
    features: ['Figma to WordPress', 'Elementor Pro', 'Breakdance', 'ACF Fields', 'Responsive QA'],
    tags: ['WordPress', 'Figma', 'Elementor Pro', 'Breakdance', 'ACF'],
    accentColor: '#c96f3b',
    image: '/assets/demos/figma-to-wordpress.svg',
    mockupType: 'desktop',
    demoUrl: '/demos/figma-to-wordpress/',
  },
  {
    id: 'woocommerce-store',
    category: 'woocommerce',
    platform: 'WooCommerce',
    title: 'WooCommerce Store — Atlas Supply Demo',
    buildType: 'Self-Initiated Demo Build',
    focusArea: 'Catalog, Cart & Checkout Flow',
    description:
      'A complete storefront demo for a fictional everyday-carry brand: filterable catalog, product quick view with variations, cart drawer with coupon and free-shipping logic, and a validated checkout flow. Built to mirror a WordPress + WooCommerce + Elementor Pro + ACF setup.',
    deliverables: [
      '10-product catalog with category filters, live search, and sorting',
      'Product quick view with variant selection and ACF-style spec table',
      'Cart drawer with coupon logic (try DEMO10) and free-shipping progress',
      'Validated checkout with per-field errors and live order summary',
      'Keyboard-accessible modal and drawer with focus management',
    ],
    features: ['WooCommerce', 'Product Variations', 'Coupon Logic', 'Cart Drawer', 'Checkout'],
    tags: ['WooCommerce', 'WordPress', 'Elementor Pro', 'ACF', 'eCommerce'],
    accentColor: '#14532d',
    image: '/assets/demos/woocommerce-store.svg',
    mockupType: 'dual',
    demoUrl: '/demos/woocommerce-store/',
  },
  {
    id: 'tutor-lms-academy',
    category: 'lms',
    platform: 'Tutor LMS',
    title: 'SkillForge Academy — Tutor LMS Demo',
    buildType: 'Self-Initiated Demo Build',
    focusArea: 'Course Catalog, Enrollment & Student Dashboard',
    description:
      'A working simulation of a Tutor LMS academy: searchable course catalog, curriculum previews, one-click enrollment, and a student dashboard with persistent lesson progress. Built to demonstrate the WordPress + Tutor LMS Pro + Elementor Pro + ACF + WooCommerce stack used for real course platforms.',
    deliverables: [
      '6-course catalog with live search plus category and level filters',
      'Course detail modal with outcomes and curriculum accordion',
      'Demo enrollment flow into a personal student dashboard',
      'Lesson checklists with progress bars that persist across reloads',
      'Accessible dialog, accordions, and progress indicators',
    ],
    features: ['Tutor LMS', 'Course Catalog', 'Student Dashboard', 'Progress Tracking'],
    tags: ['WordPress', 'Tutor LMS', 'Elementor Pro', 'ACF', 'WooCommerce'],
    accentColor: '#5b3df0',
    image: '/assets/demos/tutor-lms-academy.svg',
    mockupType: 'desktop',
    demoUrl: '/demos/tutor-lms-academy/',
  },
  {
    id: 'shopify-custom-sections',
    category: 'shopify',
    platform: 'Shopify',
    title: 'Shopify Custom Sections — Verdana Skin Demo',
    buildType: 'Self-Initiated Demo Build',
    focusArea: 'Merchant-Editable Dawn Sections & Theme Editor UX',
    description:
      'A self-initiated demo store built to show how custom Dawn sections put everyday changes in the merchant\u2019s hands: edit the hero, announcement bar, spacing, and section visibility in a live theme editor simulator, then browse the matching Liquid sections with full schema settings.',
    deliverables: [
      'Live theme editor simulator wired to the storefront',
      'Three installable Liquid sections with schema settings and blocks',
      'Metafield-driven product badges and card notes',
      'Quick add with variant selection and live line totals',
      'Cart drawer with free-shipping progress bar',
    ],
    features: ['Shopify Dawn', 'Liquid Sections', 'Metafields', 'Quick Add', 'Cart Drawer'],
    tags: ['Shopify', 'Dawn', 'Liquid', 'Custom Sections', 'Metafields'],
    accentColor: '#1e3a2f',
    image: '/assets/demos/shopify-custom-sections.svg',
    mockupType: 'dual',
    demoUrl: '/demos/shopify-custom-sections/',
  },
  {
    id: 'personal-portfolio',
    category: 'portfolio',
    platform: 'React + Vite',
    title: 'Personal Portfolio Website',
    buildType: 'Self-Initiated Demo Build',
    focusArea: 'Design, Build & Continuous Deployment',
    description:
      'This site itself: designed and built with React, Vite, and Tailwind CSS, versioned on GitHub, and auto-deployed to Netlify on every merge. Includes dark/light themes, structured data, and the four live demo builds above.',
    deliverables: [
      'React 19 + Vite + Tailwind CSS front end with dark/light themes',
      'GitHub-to-Netlify continuous deployment pipeline',
      'SEO metadata, structured data, sitemap, and llms.txt',
      'Accessible navigation, focus states, and reduced-motion support',
    ],
    features: ['React', 'Vite', 'Tailwind CSS', 'Netlify', 'SEO'],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    accentColor: '#0a0a0a',
    image: '/assets/demos/portfolio-website.svg',
    mockupType: 'desktop',
    demoUrl: '/',
  },
];

export const servicesData: Service[] = [
  {
    id: 1,
    number: '01',
    title: 'Figma to WordPress',
    description: 'Figma, PSD, XD, or HTML converted to responsive WordPress',
    details:
      'Send a design file and get back a live WordPress site built with Elementor Pro or Breakdance, with ACF editable fields so you can update content without touching layout. Pixel-perfect spacing, responsive breakpoints, and a handover checklist on every build.',
    deliverables: [
      'Responsive build matching your design at desktop, tablet, and mobile',
      'Global colors and fonts set up for consistent future pages',
      'ACF fields for headlines, FAQs, services, and repeatable content',
      'Accessibility and performance pass before handover',
    ],
    turnaround: '3–10 Days',
    tags: ['Figma to WordPress', 'Elementor Pro', 'Breakdance', 'ACF'],
  },
  {
    id: 2,
    number: '02',
    title: 'WordPress & WooCommerce',
    description: 'Business sites, online stores, custom functionality',
    details:
      'WordPress websites and WooCommerce stores that are easy to manage: custom product pages, inventory-style listings with ACF, payment and shipping setup, and clean structure your team can actually edit.',
    deliverables: [
      'WooCommerce catalog, variations, coupons, and checkout setup',
      'Custom product and listing templates with structured ACF fields',
      'Payment gateway and shipping rule configuration',
      'Security hardening and update routine',
    ],
    turnaround: '1–3 Weeks',
    tags: ['WordPress', 'WooCommerce', 'ACF', 'Elementor Pro'],
  },
  {
    id: 3,
    number: '03',
    title: 'Tutor LMS Course Platforms',
    description: 'Online academies with courses, students, and payments',
    details:
      'Course platforms on WordPress + Tutor LMS Pro: course catalogs, curriculum structure, student dashboards, quizzes, and WooCommerce checkout for paid enrollments.',
    deliverables: [
      'Course, lesson, and quiz structure set up for your content',
      'Student dashboard and progress tracking configuration',
      'Paid enrollment via WooCommerce with coupons',
      'Landing pages for courses built with Elementor Pro',
    ],
    turnaround: '1–3 Weeks',
    tags: ['Tutor LMS', 'WordPress', 'Elementor Pro', 'WooCommerce'],
  },
  {
    id: 4,
    number: '04',
    title: 'Shopify Custom Sections',
    description: 'Dawn sections merchants can edit without a developer',
    details:
      'Custom Liquid sections for Dawn-based stores with the right settings exposed in the theme editor, metafield-driven product content, quick add, and cart drawer improvements.',
    deliverables: [
      'Custom sections with schema settings and reorderable blocks',
      'Metafields for badges, notes, and product details',
      'Quick add with variant selection and cart drawer tuning',
      'Store setup help: collections, navigation, and policies',
    ],
    turnaround: '3–10 Days',
    tags: ['Shopify', 'Dawn', 'Liquid', 'Metafields'],
  },
  {
    id: 5,
    number: '05',
    title: 'Wix Studio Websites',
    description: 'CMS collections, dynamic pages, and Velo JavaScript',
    details:
      'Wix Studio sites with structured CMS collections, dynamic listing and detail pages, search and filtering, and custom Velo JavaScript where the standard tools stop.',
    deliverables: [
      'Responsive Wix Studio layout across breakpoints',
      'CMS collections with dynamic repeater and item pages',
      'Search, filtering, and form logic with Velo',
      'Domain, SEO basics, and launch checklist',
    ],
    turnaround: '1–2 Weeks',
    tags: ['Wix Studio', 'Velo JS', 'CMS Collections'],
  },
  {
    id: 6,
    number: '06',
    title: 'Speed & Accessibility Fixes',
    description: 'PageSpeed improvements, bug fixing, responsive repairs',
    details:
      'Audits and fixes for existing sites: image and script cleanup, caching setup, layout and mobile repairs, accessibility issues, and honest before/after PageSpeed reporting.',
    deliverables: [
      'PageSpeed audit with prioritized fix list',
      'Image compression, caching, and script cleanup',
      'Mobile and responsive layout repairs',
      'Accessibility fixes: focus states, labels, contrast',
    ],
    turnaround: '2–7 Days',
    tags: ['PageSpeed', 'Accessibility', 'Bug Fixing', 'WordPress'],
  },
  {
    id: 7,
    number: '07',
    title: 'Webflow, Squarespace & Design (Extended)',
    description: 'Delivered with trusted collaborators, managed by me',
    details:
      'For Webflow, Squarespace, and Figma/UI design work, I bring in trusted collaborators who specialize in those areas. I manage the project, communication, quality checks, and delivery, so you still have one point of contact.',
    deliverables: [
      'Webflow and Squarespace builds via specialist collaborators',
      'Figma website and landing page design',
      'Single point of contact for scope, updates, and QA',
      'Handover walkthrough so you can manage the site yourself',
    ],
    turnaround: 'Scoped per project',
    tags: ['Webflow', 'Squarespace', 'Figma', 'UI Design'],
  },
];

/* Real client testimonials will be added once available */
export const testimonialsData: Testimonial[] = [];
