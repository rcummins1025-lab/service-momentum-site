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

  // Home: keep the bottom button bar tucked away while the hero buttons show,
  // so it does not cover the example phone on the first screen.
  var bar = document.querySelector(".mobile-bar");
  var heroBtns = document.querySelector(".hero .btn-row");
  if (bar && heroBtns && "IntersectionObserver" in window) {
    var r = heroBtns.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) bar.classList.add("is-tucked");
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-tucked", entries[0].isIntersecting);
    }).observe(heroBtns);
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
