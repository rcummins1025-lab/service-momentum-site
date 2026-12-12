#!/usr/bin/env node
/**
 * build.mjs: writes every marketing page from src/pages.mjs.
 * Run: npm run build. The output is plain static HTML that GitHub Pages serves
 * as is. Edit the words in src/pages.mjs, never the built HTML by hand.
 * Legal pages (privacy.html, terms.html, sms-consent.html) are built here too,
 * from src/legal/*.html, inside the same header and footer.
 */
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, PAGES, PHONE } from "../src/pages.mjs";

const CHECK = "Book your free consultation";
// Main button opens the live Calendly page (Dec 12, Ryan). The form stays on contact.html.
const CHECK_HREF = "https://calendly.com/aj-servicemomentumsystems/30min";
const FORM_HREF = "contact.html?want=consultation";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Visible text in FAQ answers may hold simple inline HTML; schema gets plain text.
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&ldquo;|&rdquo;/g, (m) => (m === "&ldquo;" ? "\u201c" : "\u201d")).replace(/&lsquo;|&rsquo;/g, (m) => (m === "&lsquo;" ? "\u2018" : "\u2019")).replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

const NAV = [
  ["google-maps/", "Google Maps"],
  ["ai-search/", "AI answers"],
  ["google-reviews/", "Reviews"],
  ["speed-to-lead/", "Fast replies"],
  ["pricing/", "Pricing"]
];

function urlFor(path) {
  return SITE.url + "/" + path;
}

function header(rel, current) {
  const links = NAV.map(
    ([href, label]) =>
      `<li><a href="${rel}${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a></li>`
  ).join("");
  return `<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="${rel || "./"}" aria-label="Service Momentum home">
      <img src="${rel}assets/sm-logo.svg" width="46" height="20" alt="" />
      <span>Service Momentum</span>
    </a>
    <nav class="main-nav" aria-label="Main">
      <ul>${links}</ul>
    </nav>
    ${PHONE ? `<a class="head-call" href="tel:${PHONE.tel}" aria-label="Call ${PHONE.show}"><span class="head-call-num">${PHONE.show}</span><span class="head-call-short" aria-hidden="true">Call</span></a>` : ""}
    <a class="btn btn-small head-cta" href="${CHECK_HREF}">${CHECK}</a>
    <details class="menu">
      <summary aria-label="Open menu"><span></span><span></span><span></span></summary>
      <ul>${links}<li><a href="${rel}websites/">Websites</a></li><li><a href="${CHECK_HREF}">${CHECK}</a></li><li><a href="${rel}${FORM_HREF}">Send us your details</a></li></ul>
    </details>
  </div>
</header>`;
}

function footer(rel) {
  return `<footer class="site-foot">
  <div class="wrap foot-grid">
    <div>
      <p class="foot-brand"><img src="${rel}assets/sm-logo.svg" width="46" height="20" alt="" /> Service Momentum</p>
      <p>Custom websites and Google Business Profile setup for local home-service businesses. Built by a team that has run home-service businesses. Based in Maine, working with owners across the US.</p>
      <p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      ${PHONE ? `<p><a href="tel:${PHONE.tel}">${PHONE.show}</a></p>` : ""}
    </div>
    <nav aria-label="What we do">
      <p class="foot-h">What we do</p>
      <ul>
        <li><a href="${rel}google-maps/">Google Maps and Business Profile</a></li>
        <li><a href="${rel}ai-search/">Show up in AI answers</a></li>
        <li><a href="${rel}google-reviews/">More 5-star reviews</a></li>
        <li><a href="${rel}speed-to-lead/">Hear about every lead fast</a></li>
        <li><a href="${rel}websites/">Websites</a></li>
      </ul>
    </nav>
    <nav aria-label="Company">
      <p class="foot-h">Company</p>
      <ul>
        <li><a href="${rel}pricing/">Pricing</a></li>
        <li><a href="${rel || "./"}#faq">FAQ</a></li>
        <li><a href="${CHECK_HREF}">${CHECK}</a></li>
        <li><a href="${rel}${FORM_HREF}">Send us your details</a></li>
        <li><a href="${rel}privacy.html">Privacy</a></li>
        <li><a href="${rel}terms.html">Terms</a></li>
        <li><a href="${rel}sms-consent.html">SMS consent</a></li>
      </ul>
    </nav>
  </div>
  <div class="wrap foot-fine">
    <p>&copy; 2026 Service Momentum. We never promise rankings, leads or revenue. Anything marked &ldquo;Example&rdquo; uses made-up data.</p>
  </div>
</footer>
<div class="mobile-bar${PHONE ? "" : " mobile-bar-one"}" role="region" aria-label="Quick actions">
  ${PHONE ? `<a class="btn btn-ghost" href="tel:${PHONE.tel}">Call now</a>` : ""}
  <a class="btn" href="${CHECK_HREF}">${CHECK}</a>
</div>`;
}

function faqHtml(faq) {
  return `<div class="faq">${faq
    .map((f) => `<details><summary><h3>${esc(plain(f.q))}</h3></summary><div class="faq-a"><p>${f.a}</p></div></details>`)
    .join("")}</div>`;
}

function faqSchema(faq) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) }
    }))
  };
}

function breadcrumb(page) {
  if (!page.path) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
      { "@type": "ListItem", position: 2, name: page.crumb, item: urlFor(page.path) }
    ]
  };
}

function render(page) {
  const depth = page.path ? page.path.split("/").filter(Boolean).length : 0;
  const rel = page.file.includes("/") ? "../".repeat(depth) : "";
  const body = page.body(rel, { faqHtml });
  const graph = [...(page.schema ? page.schema(rel) : [])];
  if (page.faq) graph.push(faqSchema(page.faq));
  const bc = breadcrumb(page);
  if (bc) graph.push(bc);
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c");
  const canonical = urlFor(page.path);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}" />
<link rel="canonical" href="${canonical}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#050B1D" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Service Momentum" />
<meta property="og:title" content="${esc(page.ogTitle || page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${SITE.url}/assets/og-image.png" />
<meta property="og:image:alt" content="Service Momentum: You do great work, but your website doesn&rsquo;t show it." />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="${rel}assets/apple-touch-icon.png" />
<link rel="preload" href="${rel}assets/fonts/barlow-semi-condensed-800-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="${rel}styles.css" />
<script type="application/ld+json">${ld}</script>
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ""}>
<a class="skip-link" href="#main">Skip to main content</a>
${header(rel, page.path)}
<main id="main">
${body}
</main>
${footer(rel)}
<script src="${rel}js/config.js"></script>
<script src="${rel}js/site.js" defer></script>
${page.form ? `<script src="${rel}js/lead-form.js" defer></script>\n` : ""}</body>
</html>
`;
}

// Legal pages: same layout as the rest of the site, words from src/legal/.
const LEGAL_UPDATED = "December 9, 2026";
const LEGAL = [
  { file: "privacy.html", crumb: "Privacy", h1: "Privacy Policy", title: "Privacy Policy | Service Momentum",
    description: "How T&R Growth LLC dba Service Momentum handles information from this website and its T&R Growth / ServiceMomentum text messages. No cookies or analytics." },
  { file: "terms.html", crumb: "Terms", h1: "Terms of Service", title: "Terms of Service | Service Momentum",
    description: "Terms of Service for the Service Momentum website, including the SMS Terms for T&R Growth / ServiceMomentum text messages." },
  { file: "sms-consent.html", crumb: "SMS consent", h1: "SMS Consent", title: "SMS Consent | Service Momentum",
    description: "How T&R Growth LLC dba Service Momentum collects consent for T&R Growth / ServiceMomentum text messages. This page is for information only and is not a sign-up form." }
].map((l) => ({
  ...l,
  path: l.file,
  bodyClass: "legal",
  schema: () => [{ "@type": "WebPage", name: l.h1, url: urlFor(l.file), publisher: { "@type": "Organization", name: "Service Momentum", url: SITE.url + "/" } }],
  body: () => `<section class="page-head page-head-tight">
  <div class="wrap narrow">
    <h1>${l.h1}</h1>
    <p class="lead">Last updated: ${LEGAL_UPDATED}</p>
  </div>
</section>
<section class="band">
  <div class="wrap narrow prose legal-prose">
${readFileSync(join(root, "src/legal", l.file), "utf8").trim()}
  </div>
</section>`
}));

let n = 0;
for (const page of [...PAGES, ...LEGAL]) {
  const out = join(root, page.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(page));
  n++;
}

// /onboarding/ forwards paying clients to the onboarding form on Railway and keeps
// the query string (?plan=...&session_id=...) so the form knows the plan and payment.
// Written here so every build keeps it. Not in the sitemap, and not indexed.
const ONBOARDING_TARGET = "https://zentradesk-middleware-production.up.railway.app/onboarding";
const onboardingHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Continue to onboarding | Service Momentum</title>
<meta name="description" content="Continue to the Service Momentum onboarding form to tell us about your business and get your setup started." />
<meta name="robots" content="noindex, nofollow" />
<meta name="theme-color" content="#050B1D" />
<link rel="icon" href="../favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="../styles.css" />
<script>
  (function () {
    window.location.replace("${ONBOARDING_TARGET}" + window.location.search + window.location.hash);
  })();
</script>
<noscript>
<meta http-equiv="refresh" content="0; url=${ONBOARDING_TARGET}" />
</noscript>
<style>
  .onboarding-redirect { min-height: 70vh; display: flex; align-items: center; }
  .onboarding-redirect .wrap { text-align: left; }
  .onboarding-redirect p { margin-top: 1rem; }
</style>
</head>
<body>
<main id="main" class="onboarding-redirect">
  <div class="wrap narrow">
    <p class="foot-brand"><img src="../assets/sm-logo.svg" width="46" height="20" alt="" /> Service Momentum</p>
    <h1>Taking you to your onboarding form</h1>
    <p class="lead">If the page does not open by itself, use the button below.</p>
    <p><a class="btn" id="onboarding-continue" href="${ONBOARDING_TARGET}">Continue to onboarding</a></p>
  </div>
</main>
<script>
  (function () {
    var a = document.getElementById("onboarding-continue");
    if (a) a.href = "${ONBOARDING_TARGET}" + window.location.search + window.location.hash;
  })();
</script>
</body>
</html>
`;
mkdirSync(join(root, "onboarding"), { recursive: true });
writeFileSync(join(root, "onboarding/index.html"), onboardingHtml);
n++;

// sitemap.xml lists every built page plus the legal pages.
const today = new Date().toISOString().slice(0, 10);
const urls = [...PAGES.map((p) => urlFor(p.path)), ...["privacy.html", "terms.html", "sms-consent.html"].map(urlFor)];
writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
);
console.log(`Built ${n} pages and sitemap.xml`);
