"use strict";

/* Northbeam Studio demo interactions:
   mobile nav, design-vs-build slider, breakpoint switcher,
   conversion checklist progress, FAQ accordion, demo form. */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  /* ---------- Design vs Build comparison slider ---------- */
  var stage = document.getElementById("compare-stage");
  var range = document.getElementById("compare-range");
  var output = document.getElementById("compare-output");
  function setSplit(value) {
    var v = Math.max(0, Math.min(100, Number(value) || 0));
    if (stage) stage.style.setProperty("--split", v + "%");
    if (output) output.textContent = v + "% design / " + (100 - v) + "% build";
  }
  if (range) {
    range.addEventListener("input", function () { setSplit(range.value); });
    setSplit(range.value);
  }
  /* Pointer drag directly on the stage (mouse + touch), synced with the range. */
  if (stage && range) {
    var dragging = false;
    function splitFromEvent(event) {
      var rect = stage.getBoundingClientRect();
      var pct = ((event.clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, Math.round(pct)));
      range.value = String(pct);
      setSplit(pct);
    }
    stage.addEventListener("pointerdown", function (event) {
      dragging = true;
      stage.setPointerCapture(event.pointerId);
      splitFromEvent(event);
    });
    stage.addEventListener("pointermove", function (event) {
      if (dragging) splitFromEvent(event);
    });
    stage.addEventListener("pointerup", function () { dragging = false; });
    stage.addEventListener("pointercancel", function () { dragging = false; });
  }

  /* ---------- Breakpoint switcher ---------- */
  var bpButtons = document.querySelectorAll(".bp-btn");
  var bpFrame = document.getElementById("bp-frame");
  var bpSpec = document.getElementById("bp-spec");
  var bpSpecs = {
    desktop: "Desktop 1440px — two-column hero, 96px section padding, 64px headline, full navigation.",
    tablet: "Tablet 768px — hero stacks, artwork capped at 280px, cards reflow to two columns, navigation still full.",
    mobile: "Mobile 390px — single column, hamburger navigation, full-width 44px+ tap targets, headline scales to 40px."
  };
  bpButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var bp = btn.getAttribute("data-bp");
      bpButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (bpFrame) bpFrame.className = "bp-frame bp-" + bp;
      if (bpSpec && bpSpecs[bp]) bpSpec.textContent = bpSpecs[bp];
    });
  });

  /* ---------- Conversion checklist progress ---------- */
  var checks = document.querySelectorAll(".check-item");
  var fill = document.getElementById("progress-fill");
  var bar = document.getElementById("progress-bar");
  var value = document.getElementById("progress-value");
  var note = document.getElementById("progress-note");
  var checkAll = document.getElementById("check-all");
  function updateProgress() {
    var done = 0;
    checks.forEach(function (c) { if (c.checked) done += 1; });
    var pct = checks.length ? Math.round((done / checks.length) * 100) : 0;
    if (fill) fill.style.width = pct + "%";
    if (bar) bar.setAttribute("aria-valuenow", String(pct));
    if (value) value.textContent = pct + "%";
    if (note) {
      note.textContent = done === checks.length
        ? "All " + checks.length + " checks verified — ready for handover."
        : done + " of " + checks.length + " checks complete. A build ships at " + checks.length + " of " + checks.length + ".";
    }
    if (checkAll) checkAll.textContent = done === checks.length ? "Reset checklist" : "Mark all verified";
  }
  checks.forEach(function (c) { c.addEventListener("change", updateProgress); });
  if (checkAll) {
    checkAll.addEventListener("click", function () {
      var allDone = Array.prototype.every.call(checks, function (c) { return c.checked; });
      checks.forEach(function (c) { c.checked = !allDone; });
      updateProgress();
    });
  }
  updateProgress();

  /* ---------- FAQ accordion (one open at a time) ---------- */
  var accButtons = document.querySelectorAll(".acc-btn");
  accButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      accButtons.forEach(function (b) {
        b.setAttribute("aria-expanded", "false");
        var p = document.getElementById(b.getAttribute("aria-controls"));
        if (p) p.hidden = true;
        var icon = b.querySelector(".acc-icon");
        if (icon) icon.textContent = "+";
      });
      if (willOpen && panel) {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        var openIcon = btn.querySelector(".acc-icon");
        if (openIcon) openIcon.textContent = "−";
      }
    });
  });

  /* ---------- Demo contact form (sends nothing) ---------- */
  var form = document.getElementById("contact-form");
  var formNote = document.getElementById("form-note");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("cf-name");
      var email = document.getElementById("cf-email");
      if (!name.value.trim() || !email.value.trim() || email.value.indexOf("@") === -1) {
        formNote.textContent = "Please add your name and a valid email — in a live build this form would send to the site owner.";
        (name.value.trim() ? email : name).focus();
        return;
      }
      formNote.textContent = "Thanks, " + name.value.trim() + ". This is a demo form, so nothing was sent — in the WordPress build it connects to email or a CRM.";
      form.reset();
    });
  }
});
