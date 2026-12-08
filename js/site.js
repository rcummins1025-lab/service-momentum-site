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
