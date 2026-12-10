/**
 * Header (scroll state, mobile menu) and the mobile consultation bar.
 * Same behaviour as Header.tsx and MobileConsultation.tsx in the React site.
 */
(function () {
  "use strict";
  var header = document.querySelector("[data-tsi-header]");
  var toggle = document.querySelector("[data-tsi-menu-toggle]");
  var label = document.querySelector("[data-tsi-menu-label]");
  var mobileNav = document.getElementById("tsi-mobile-nav");
  var cta = document.querySelector("[data-tsi-mobile-cta]");

  function isOpen() {
    return !!toggle && toggle.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    if (!header || !toggle || !mobileNav) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
    if (label) label.textContent = open ? "Close menu" : "Open menu";
    update();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function enquiryVisible() {
    var forms = document.querySelectorAll("[data-tsi-enquiry]");
    for (var i = 0; i < forms.length; i++) {
      var box = forms[i].getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) return true;
    }
    return false;
  }

  // Scrollbar width for the CSS gutter (100vw includes it on desktop browsers).
  function measureScrollbar() {
    document.documentElement.style.setProperty(
      "--tsi-scrollbar",
      window.innerWidth - document.documentElement.clientWidth + "px",
    );
  }
  measureScrollbar();
  window.addEventListener("resize", measureScrollbar, { passive: true });

  function update() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
    if (cta) cta.hidden = window.scrollY <= 420 || isOpen() || enquiryVisible();
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();

  // Sections and cards fade up as they enter the view. Content stays visible without
  // JavaScript, and nothing moves when the visitor prefers reduced motion.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    var targets = document.querySelectorAll(
      ".tsi-band:not(.tsi-home-hero) > *, .tsi-card, .tsi-process > *, .tsi-faq > *, .tsi-legal > *",
    );
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("tsi-reveal");
        observer.observe(el);
      }
    });
  }
})();
