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

  // Light motion, skipped for people who ask for less motion. Sections below
  // the first screen fade in once, and result numbers count up once. Without
  // JavaScript everything simply shows.
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still && "IntersectionObserver" in window) {
    var once = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        once.unobserve(en.target);
        if (en.target.hasAttribute("data-count")) countUp(en.target);
        else en.target.classList.add("in");
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    var secs = document.querySelectorAll("main .band");
    for (var j = 0; j < secs.length; j++) {
      if (secs[j].getBoundingClientRect().top > window.innerHeight) {
        secs[j].classList.add("reveal");
        once.observe(secs[j]);
      }
    }
    var nums = document.querySelectorAll("[data-count]");
    for (var k = 0; k < nums.length; k++) once.observe(nums[k]);
  }
  function countUp(el) {
    var end = parseInt(el.getAttribute("data-count"), 10);
    if (!(end > 0)) return;
    var t0 = null;
    el.textContent = "0";
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 900, 1);
      el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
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
