/* Small page helpers. Everything fails open: with no JavaScript every link
 * and section still works. */
(function () {
  "use strict";
  var cfg = window.SM_CONFIG || {};

  // Close the phone menu after a tap on one of its links.
  var menu = document.querySelector(".menu");
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.removeAttribute("open");
    });
    document.addEventListener("click", function (e) {
      if (menu.hasAttribute("open") && !menu.contains(e.target)) menu.removeAttribute("open");
    });
  }

  // Home: the bottom button bar is hidden by CSS and only shows once the hero
  // buttons (the same two buttons) have scrolled away.
  var bar = document.querySelector(".page-home .mobile-bar");
  var heroBtns = document.querySelector(".hero .btn-row");
  if (bar && heroBtns && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-shown", !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
    }).observe(heroBtns);
  }

  // Light motion, skipped for people who ask for less motion. Nothing starts
  // hidden: a section gets a short fade up only as it is about to scroll into
  // view.
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still && "IntersectionObserver" in window) {
    var once = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        once.unobserve(en.target);
        en.target.classList.add("rise");
      });
    }, { rootMargin: "0px 0px 0px 0px", threshold: 0 });
    var secs = document.querySelectorAll("main .band");
    for (var j = 0; j < secs.length; j++) {
      if (secs[j].getBoundingClientRect().top > window.innerHeight) once.observe(secs[j]);
    }
  }

  // "Start now" goes to the Tier 1 Stripe link only when one is set and safe.
  var url = String(cfg.tier1CheckoutUrl || "").trim();
  if (/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]+$/.test(url)) {
    var links = document.querySelectorAll('[data-checkout="tier1"]');
    for (var i = 0; i < links.length; i++) {
      links[i].href = url;
      links[i].rel = "noopener";
    }
  }
})();
