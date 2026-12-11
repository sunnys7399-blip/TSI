/**
 * Site chrome: full-screen menu (focus kept inside, Escape closes, focus returns to the
 * trigger), header colour over dark chapters, and the mobile consultation bar.
 */
(function () {
  "use strict";
  var header = document.querySelector("[data-tsi-header]");
  var overlay = document.querySelector("[data-tsi-overlay]");
  var opener = document.querySelector("[data-tsi-menu-open]");
  var closer = document.querySelector("[data-tsi-menu-close]");
  var cta = document.querySelector("[data-tsi-mobile-cta]");

  function focusables() {
    return overlay
      ? Array.prototype.slice.call(overlay.querySelectorAll("a[href], button:not([disabled])"))
      : [];
  }

  function setOpen(open) {
    if (!overlay || !opener) return;
    overlay.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("tsi-menu-open", open);
    if (open) {
      (closer || focusables()[0]).focus();
    } else {
      opener.focus();
    }
    update();
  }

  if (opener && overlay) {
    opener.addEventListener("click", function () {
      setOpen(true);
    });
    if (closer) {
      closer.addEventListener("click", function () {
        setOpen(false);
      });
    }
    overlay.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      var items = focusables();
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function onScreen(selector) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) {
      var box = nodes[i].getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) return true;
    }
    return false;
  }

  // Is the header currently over a dark chapter? Then it stays transparent with light type.
  function overDark() {
    var line = header ? header.getBoundingClientRect().bottom : 0;
    var nodes = document.querySelectorAll("[data-tsi-dark], .tsi-is-dark");
    for (var i = 0; i < nodes.length; i++) {
      var box = nodes[i].getBoundingClientRect();
      if (box.top <= line && box.bottom > line) return true;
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

  var queued = false;
  function update() {
    queued = false;
    if (header) {
      var dark = header.classList.contains("tsi-header--over-dark") && overDark();
      header.classList.toggle("is-scrolled", window.scrollY > 40 && !dark);
    }
    if (cta) {
      cta.hidden =
        window.scrollY <= 420 ||
        (overlay && !overlay.hidden) ||
        onScreen("[data-tsi-enquiry], form.tsi-inquiry");
    }
  }
  function schedule() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(update);
    }
  }

  measureScrollbar();
  window.addEventListener("resize", measureScrollbar, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  update();
})();
