/* "Book a free call" form. No dependencies, no tracking, no cookies.
 * Sends ONLY to window.SM_CONFIG.formEndpoint (js/config.js).
 * Shows success only after a real 2xx answer. Never fakes a send.
 */
(function () {
  "use strict";
  var form = document.getElementById("lead-form");
  if (!form) return;

  var cfg = window.SM_CONFIG || {};
  var HONEYPOT = "_gotcha";
  var TIMEOUT_MS = 20000;
  var IDLE = "Send my request";
  var submitBtn = document.getElementById("lead-submit");
  var statusEl = document.getElementById("form-status");
  var errorEl = document.getElementById("form-error");
  var success = document.getElementById("lead-success");
  var mode = String(cfg.formEndpointMode || "json").toLowerCase() === "formspree" ? "formspree" : "json";
  var email = cfg.email || "hello@servicemomentumsystems.com";

  function param(name) {
    try { return new URLSearchParams(location.search).get(name) || ""; } catch (e) { return ""; }
  }
  function clean(v, max) {
    v = String(v || "").replace(/\s+/g, " ").trim();
    return v && v.length <= (max || 40) && /^[A-Za-z0-9 ._-]+$/.test(v) ? v : "";
  }

  // Pick the right "What would you like?" option from the link they tapped.
  var want = clean(param("want"));
  var radios = form.querySelectorAll('input[name="want"]');
  function syncWant() {
    for (var i = 0; i < radios.length; i++) radios[i].parentNode.classList.toggle("on", radios[i].checked);
  }
  for (var i = 0; i < radios.length; i++) {
    if (want && radios[i].value === want) radios[i].checked = true;
    radios[i].addEventListener("change", syncWant);
  }
  syncWant();
  var planField = document.getElementById("plan-field");
  if (planField) planField.value = clean(param("plan")) || (want === "tier1" ? "tier1" : "");
  var src = document.getElementById("referral-source");
  if (src) src.value = clean(param("source"), 80) || "direct";

  function endpointOk(url) {
    var u;
    try { u = new URL(url); } catch (e) { return false; }
    var local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
    if (u.protocol !== "https:" && !(u.protocol === "http:" && local)) return false;
    if (location.protocol === "https:" && u.protocol !== "https:") return false;
    return !/zentradesk|middleware|railway/i.test(u.hostname + u.pathname);
  }
  function setStatus(kind, msg) {
    statusEl.className = "form-status" + (kind === "err" ? " err" : "");
    statusEl.textContent = msg;
    statusEl.hidden = false;
  }
  function sending(on) {
    submitBtn.disabled = on;
    submitBtn.textContent = on ? "Sending…" : IDLE;
  }

  var MSG = {
    name: "Please add your name.",
    business_name: "Please add your business name.",
    phone: "Please add a phone number so we can call you.",
    email: "Please add an email we can reply to.",
    trade: "Please choose your trade.",
    city: "Please add your town or city.",
    contact_consent: "Please tick the box so we can contact you."
  };
  function validate() {
    var controls = form.querySelectorAll("input, select");
    var first = null;
    for (var i = 0; i < controls.length; i++) {
      var c = controls[i];
      if (c.name === HONEYPOT || c.type === "hidden" || c.type === "radio") continue;
      var bad = !c.checkValidity();
      if (c.type !== "checkbox") c.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad && !first) first = c;
    }
    if (!first) return true;
    var msg = MSG[first.name] || "Please check this field.";
    if (first.name === "email" && first.value) msg = "That email doesn’t look right.";
    errorEl.textContent = msg;
    first.focus();
    return false;
  }
  form.addEventListener("input", function (e) {
    if (e.target.getAttribute("aria-invalid") === "true" && e.target.checkValidity()) e.target.setAttribute("aria-invalid", "false");
  });

  function collect() {
    var data = {};
    new FormData(form).forEach(function (v, k) {
      if (k !== HONEYPOT) data[k] = typeof v === "string" ? v.trim() : v;
    });
    if (!data.sms_consent) data.sms_consent = "no"; // record the "no" explicitly
    data.meta_product = cfg.productName || "Service Momentum";
    data.meta_source = "servicemomentum-site-form";
    data.meta_page = location.pathname;
    data.meta_submitted_at = new Date().toISOString();
    if (mode === "formspree") {
      if (data.email) data._replyto = data.email;
      data._subject = "Service Momentum: " + (data.want || "request") + ": " + (data.business_name || "new request");
    }
    return data;
  }

  function done() {
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitBtn.disabled) return;
    statusEl.hidden = true;
    errorEl.textContent = "";
    if (!validate()) return;

    var endpoint = String(cfg.formEndpoint || "").trim();
    if (!endpoint) {
      setStatus("info", "This form isn’t connected yet, so nothing was sent. Please email " + email + " and we’ll set up your call.");
      return;
    }
    if (!endpointOk(endpoint)) {
      setStatus("err", "This form isn’t set up right. Please email " + email + ".");
      return;
    }
    var trap = form.querySelector('[name="' + HONEYPOT + '"]');
    if (trap && trap.value) return; // a bot filled the hidden trap

    var payload = collect();
    var opts = { method: "POST", headers: { Accept: "application/json" } };
    if (mode === "formspree") {
      var fd = new FormData();
      Object.keys(payload).forEach(function (k) { fd.append(k, payload[k]); });
      opts.body = fd;
    } else {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(payload);
    }
    var timedOut = false;
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    if (ctrl) opts.signal = ctrl.signal;
    var timer = setTimeout(function () { timedOut = true; if (ctrl) ctrl.abort(); }, TIMEOUT_MS);
    sending(true);
    setStatus("info", "Sending…");

    fetch(endpoint, opts)
      .then(function (res) {
        clearTimeout(timer);
        if (res.ok) return done();
        return res.json().catch(function () { return null; }).then(function (body) {
          var said = body && body.errors && body.errors.length
            ? body.errors.map(function (x) { return x.message || x.code; }).filter(Boolean).join(" ")
            : "";
          throw new Error(said || "The form service said no (" + res.status + ").");
        });
      })
      .catch(function (err) {
        clearTimeout(timer);
        sending(false);
        var why = timedOut ? "It took too long to send." : err && err.message && !/fetch|network|abort/i.test(err.message) ? err.message : "We couldn’t reach the form service.";
        setStatus("err", why + " Nothing was lost on your side. Please try again, or email " + email + ".");
      })
      .then(function () {
        if (!form.hidden) sending(false);
      });
  });
})();
