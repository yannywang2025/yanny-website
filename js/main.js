(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var accordion = document.querySelector(".sections-accordion");
  if (accordion) {
    var panels = accordion.querySelectorAll("details.panel");
    panels.forEach(function (panel) {
      panel.addEventListener("toggle", function () {
        if (!panel.open) return;
        panels.forEach(function (other) {
          if (other !== panel) other.open = false;
        });
      });
    });
  }

  function openPanelFromHash() {
    var id = (location.hash || "").replace(/^#/, "");
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS" && el.classList.contains("panel")) {
      el.open = true;
      if (accordion) {
        accordion.querySelectorAll("details.panel").forEach(function (d) {
          if (d !== el) d.open = false;
        });
      }
    }
  }

  window.addEventListener("DOMContentLoaded", openPanelFromHash);
  window.addEventListener("hashchange", openPanelFromHash);

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href === "#") return;
    var id = href.slice(1);
    var target = document.getElementById(id);
    if (target && target.tagName === "DETAILS" && target.classList.contains("panel")) {
      a.addEventListener("click", function () {
        target.open = true;
        if (accordion) {
          accordion.querySelectorAll("details.panel").forEach(function (d) {
            if (d !== target) d.open = false;
          });
        }
      });
    }
  });
})();
