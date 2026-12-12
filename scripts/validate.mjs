#!/usr/bin/env node
/**
 * validate.mjs: checks the built site before it ships. No dependencies.
 * Run: npm run validate. Exits non-zero on any failure.
 * Covers: page basics and SEO tags, links and files, JSON-LD and FAQ schema,
 * honest copy (prices, banned claims, Example labels, no customer data),
 * brand (no T&R/TNR outside legal + A2P wording, no retired colours),
 * the form's settings and A2P wording, sitemap, robots and llms.txt.
 */
import { readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { RETIRED_COLORS } from "./brand-lib.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://servicemomentumsystems.com";
const read = (f) => readFileSync(join(root, f), "utf8");
let fails = 0, oks = 0;
const ok = () => oks++;
const fail = (m) => { fails++; console.log("  x " + m); };
const check = (cond, msg) => (cond ? ok() : fail(msg));

const tracked = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
const html = tracked.filter((f) => f.endsWith(".html") && !f.startsWith("docs/") && !f.startsWith("src/") && existsSync(join(root, f)));
const LEGAL = ["privacy.html", "terms.html", "sms-consent.html"];
// /onboarding/ is a noindex redirect to the onboarding form, not a marketing page; it has its own checks below.
const REDIRECTS = ["onboarding/index.html"];
const marketing = html.filter((f) => !LEGAL.includes(f) && !REDIRECTS.includes(f));
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&rsquo;/g, "'").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ");
const urlOf = (f) => SITE + "/" + f.replace(/(^|\/)index\.html$/, "$1");
// Google's own stat (Dec 11, Ryan): allowed only word for word and only with the link to Google's page.
const GOOGLE_STAT = "Google says customers are 2.7 times more likely to consider a business reputable when they find a complete Business Profile on Google Search and Maps, and 70% more likely to visit.";
const GOOGLE_STAT_SOURCE = "https://support.google.com/business/answer/10515606";
const CHECK_BTN = "Book your free consultation";
// Dec 12, Ryan: every main button opens the live Calendly page; the form stays on contact.html.
const CALENDLY = "https://calendly.com/aj-servicemomentumsystems/30min";
const PRICE_LINE = "An affordable one-time setup fee plus a simple monthly fee for hosting and support, quoted on your call.";
const SMS_WORDING = "I agree to receive text messages from T&amp;R Growth / ServiceMomentum about my inquiry at the phone number I provided. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any purchase.";

console.log(`\nPages: ${marketing.length} marketing, ${LEGAL.length} legal`);
const ids = {};
for (const f of html) ids[f] = new Set([...read(f).matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

for (const f of marketing) {
  const h = read(f);
  const t = text(h);
  // Basics and SEO
  check((h.match(/<title>/g) || []).length === 1, `${f}: needs one <title>`);
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  check(title.length >= 20 && title.length <= 65, `${f}: title length ${title.length} (20-65)`);
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  check(desc.length >= 70 && desc.length <= 165, `${f}: description length ${desc.length} (70-165)`);
  check(h.includes('<html lang="en">'), `${f}: lang`);
  check(h.includes('name="viewport"'), `${f}: viewport`);
  check(h.includes(`<link rel="canonical" href="${urlOf(f)}" />`), `${f}: canonical should be ${urlOf(f)}`);
  check(h.includes('property="og:image"') && h.includes('name="twitter:card"'), `${f}: share tags`);
  check((h.match(/<h1\b/g) || []).length === 1, `${f}: exactly one h1`);
  check(h.includes('class="skip-link" href="#main"') && ids[f].has("main"), `${f}: skip link to #main`);
  // Images
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    check(/\salt="[^"]*"/.test(m[0]), `${f}: image without alt: ${m[0].slice(0, 80)}`);
    check(/\swidth="\d+"/.test(m[0]) && /\sheight="\d+"/.test(m[0]), `${f}: image without width/height`);
  }
  // Links and files
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:|sms:)/.test(u)) continue;
    const [pathPart, hash] = u.split("#");
    const clean = pathPart.split("?")[0];
    let target = clean ? resolve(dirname(join(root, f)), clean) : join(root, f);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, "index.html");
    check(existsSync(target), `${f}: broken link ${u}`);
    if (hash && existsSync(target) && target.endsWith(".html")) {
      const rel = relative(root, target);
      check(ids[rel] && ids[rel].has(hash), `${f}: missing anchor ${u}`);
    }
  }
  for (const m of h.matchAll(/href="https?:\/\/([^"/]+)/g)) {
    check(!/tnrgrowth/i.test(m[1]), `${f}: links to the old domain`);
  }
  // Schema
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  check(blocks.length === 1, `${f}: one JSON-LD block`);
  let graph = [];
  try { graph = JSON.parse(blocks[0][1])["@graph"]; ok(); } catch (e) { fail(`${f}: JSON-LD does not parse`); }
  const types = graph.flatMap((n) => [].concat(n["@type"]));
  const faqCount = (h.match(/<div class="faq">/g) || []).length ? (h.match(/<details><summary><h3>/g) || []).length : 0;
  if (faqCount) {
    const faq = graph.find((n) => n["@type"] === "FAQPage");
    check(faq && faq.mainEntity.length === faqCount, `${f}: FAQPage schema must match the ${faqCount} visible questions`);
  }
  if (f === "index.html") check(types.includes("ProfessionalService") && types.includes("WebSite"), "index.html: needs ProfessionalService + WebSite schema");
  if (f.includes("/") && f !== "pricing/index.html") check(types.includes("Service") && types.includes("BreadcrumbList"), `${f}: needs Service + BreadcrumbList schema`);
  // Honest copy
  const prices = [...t.matchAll(/\$\s?\d[\d,]*\d|\$\d/g)].map((m) => m[0].replace(/\s/g, ""));
  // Dec 11 update, Ryan: no dollar amounts on the site. Fees are quoted on the call.
  check(prices.length === 0, `${f}: dollar amount on the page (${prices.join(", ")}); fees are quoted on the call`);
  const tNoStat = t.includes(GOOGLE_STAT) ? t.replace(GOOGLE_STAT, " ") : t;
  if (t.includes(GOOGLE_STAT)) check(h.includes(`href="${GOOGLE_STAT_SOURCE}"`), `${f}: Google stat must link to Google's own page`);
  check(!/70% more likely|2\.7 times/.test(tNoStat), `${f}: Google stat must be the exact approved sentence`);
  for (const bad of [/\bwe guarantee\b|guaranteed (results|leads|rankings|jobs|reviews)/i, /\b(10x|#1 ranking|rank #1|first page guaranteed)\b/i, /AI does (it )?all/i, /database reactivation/i, /\bsmall business(es)?\b/i, /\b\d{2,3}% (more|increase|of (owners|customers|leads))\b/i, /most popular/i, /trusted by \d/i]) {
    check(!bad.test(tNoStat), `${f}: banned claim ${bad}`);
  }
  check(!/T&(amp;)?R Growth|T&(amp;)?R\b/.test(h.replace(SMS_WORDING, "")) && !/\bTNR\b|tnrgrowth|TNR_CONFIG/i.test(h), `${f}: T&R/TNR outside the A2P SMS wording`);
  for (const box of h.matchAll(/<div class="(card-x [^"]*|example-box)">([\s\S]*?)<\/div>\s*(?=<div class="card-x|<\/div>|<h2|<p class="(fine|included)"|<ul|<p>)/g)) {
    check(/Example/.test(box[2]), `${f}: example card without an "Example" label`);
  }
  check(!/Gramzow|Lauziere|Hartvigsen|Janet Ellis|207\) 351|351-5987/i.test(h), `${f}: client's customer data or phone found`);
  // Dec 11, Ryan: one main button everywhere, no client names on public pages, only promise what works today.
  check(h.includes(`class="btn btn-small head-cta" href="`) && h.includes(`head-cta" href="${CALENDLY}">${CHECK_BTN}<`), `${f}: header button must be "${CHECK_BTN}"`);
  check(!/Book a free call|Start Found|Start now|Send my request|Get your free Google check|Get the free Google check/.test(t), `${f}: old buttons are back`);
  check(!/Gavin|gavinsminisplit|Money List|past-customers|Bring back past customers/i.test(h), `${f}: Gavin, Money List or past customers on a public page`);
  if (h.includes('id="lead-form"')) {
    check(h.includes(SMS_WORDING), `${f}: SMS opt-in wording changed (A2P)`);
    check(/name="sms_consent" value="yes" \/>/.test(h) && !/name="sms_consent"[^>]*checked/.test(h), `${f}: SMS box must be optional and unticked`);
    check(/name="contact_consent" value="yes" required/.test(h), `${f}: contact consent must be required`);
    check(h.includes('name="_gotcha"'), `${f}: spam trap missing`);
    check(h.includes('href="privacy.html"') && h.includes('href="terms.html#sms-terms"'), `${f}: SMS opt-in must link Privacy and Terms`);
    const fields = [...h.matchAll(/<(input|textarea|select)\b[^>]*name="([^"]+)"[^>]*>/g)].filter((m) => !/type="hidden"|type="checkbox"/.test(m[0]) && m[2] !== "_gotcha").map((m) => m[2]);
    check(fields.join(",") === "name,business_name,phone,email,best_time,note", `${f}: form must be name, business name, phone, email, best time, note (found ${fields.join(",")})`);
    check(["name", "business_name", "phone", "email", "best_time"].every((n) => new RegExp(`name="${n}"[^>]*required`).test(h)) && !/name="note"[^>]*required/.test(h), `${f}: every field required except the note`);
    check(/name="email" type="email"/.test(h), `${f}: email field must be type email`);
  }
}

// Every count of "Example" card above is a best effort; also require labels on the home hero.
{
  // Hero phone (Service, Dec 10): one Messages-style text, a plain caption that says made-up info, no pill, no Maps or AI card.
  const home = read("index.html");
  check(/<p class="art-caption">Example with made-up info: the text you get on Growth when a new website lead comes in\.<\/p>/.test(home), "index.html: hero phone caption must say made-up info and Growth");
  check((home.match(/class="msg-bubble"/g) || []).length === 1 && !/card-ai|maps-list|art-label/.test(home), "index.html: hero phone shows one text only, no Maps or AI card");
  check(/555-01\d\d/.test(home), "index.html: hero phone number must be a fake 555-01xx number");
}
{
  const home = read("index.html");
  // Dec 11 update, Ryan: the "Instead of 4 tools" table is replaced by how the website brings in local jobs.
  check(!home.includes("Instead of 4 tools") && !/class="compare"/.test(home), "index.html: the Instead of 4 tools table must stay gone");
  check(/id="local-jobs"[\s\S]*real local jobs[\s\S]*pay for itself/.test(home), "index.html: needs the local jobs section and how it pays for itself");
  check(home.includes("From first call to running"), "index.html: keep From first call to running");
  // Dec 11, Ryan: lead with what we sell today, the Google stat, and the real people behind it.
  const hero = home.slice(home.indexOf('class="hero'), home.indexOf("</section>", home.indexOf('class="hero')));
  check(/custom website/i.test(hero) && /Google Business Profile/.test(hero) && /leads sent straight to your phone/i.test(hero), "index.html: first screen must name websites, Google Business Profile setup and leads to your phone");
  check(hero.includes(GOOGLE_STAT) && hero.includes(GOOGLE_STAT_SOURCE), "index.html: first screen must carry Google's stat with its source");
  check(home.includes("owned and run home-service businesses and marketing agencies") && !home.includes("Run by Ryan and AJ"), "index.html: experience section replaces Run by Ryan and AJ");
  check(/class="hero hero-light"/.test(hero) && /class="btn-row center">\s*<a class="btn btn-big" href="https:\/\/calendly\.com\/aj-servicemomentumsystems\/30min">Book your free consultation<\/a>/.test(hero), "index.html: white first screen with the centered Book your free consultation button");
  const reviews = home.slice(home.indexOf('id="reviews"'), home.indexOf("</section>", home.indexOf('id="reviews"')));
  check(/review playbook/i.test(reviews) && /on your website/.test(reviews) && reviews.includes('<p class="review-slot-label">Example layout</p>'), "index.html: reviews section must show the playbook and a labelled example slot");
  check(!/[\u2605\u2606]|&starf;|&#9733;/.test(home) && !/class="(stars|review-card|testimonial)/.test(home), "index.html: no star ratings or made-up reviews");
  check(!/data-count=|class="results"|id="results"|id="leads"|id="between-jobs"/.test(home), "index.html: result boxes and repeat sections stay cut (Ryan, Dec 10)");
  check(!/Four things that decide|One system, done for you/.test(home), "index.html: trimmed sections must not return");
  check(!/tag-example/.test(home), "index.html: no Example pill on home (plain caption instead)");
  const css = read("styles.css");
  check(!/\.reveal\b/.test(css) && !/opacity:\s*0\s*;[^}]*\}/.test(css.replace(/@keyframes[^{]+\{[\s\S]*?\}\s*\}/g, "")), "styles.css: nothing may start hidden (no .reveal, no opacity 0 outside keyframes)");
  check(/@media print[^{]*\{[\s\S]*\.rise[\s\S]*opacity:\s*1\s*!important/.test(css), "styles.css: print rule must force fade-in sections visible");
  check(/\.page-home \.mobile-bar \{[^}]*visibility:\s*hidden/.test(css), "styles.css: home bottom bar must be hidden by default");
}
for (const f of html) {
  check(!/\bwe (will )?(text|contact|call|message) your (past )?customers/i.test(read(f)), `${f}: never say we text or contact the owner's customers`);
}
// Dec 11, Ryan: headline is "You do great work, but your website doesn't show it". LinkedIn page confirmed as his, so schema sameAs keeps it.
check(/<h1>You do great work, but your website doesn(&rsquo;|’)t show(&nbsp;|\s)*it\.<\/h1>/.test(read("index.html")), "index.html: headline must be 'You do great work, but your website doesn't show it'");
for (const f of [...html, "llms.txt"]) check(!/get booked/i.test(read(f)), `${f}: old headline 'get booked' must not return`);
check(/"sameAs":\s*\[\s*"https:\/\/www\.linkedin\.com\/company\/service-momentum"\s*\]/.test(read("index.html")), "index.html: Organization schema keeps the LinkedIn sameAs");

// Dec 11, Ryan: only promise what works today. No "(at launch)" anywhere, no em or en dashes.
for (const f of [...html, "llms.txt"]) {
  check(!/at launch/i.test(read(f)), `${f}: "(at launch)" is back`);
  check(!/[\u2013\u2014]|&mdash;|&ndash;/.test(read(f)), `${f}: em or en dash`);
}
// We do not send anything to a client's customers, so a line about it must say "never" or be an instruction to the owner.
for (const f of [...html, "llms.txt"]) {
  const text = read(f).replace(/<script[\s\S]*?<\/script>/g, (m) => m.replace(/[{}\[\]"]/g, " ")).replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");
  for (const sent of text.split(/(?<=[.!?])\s+|\n/)) {
    if (/\bwe (send|ask|text|message|email)\b[^.]*\bcustomers?\b/i.test(sent) && !/\bnever\b/i.test(sent) && !/^\s*(Ask|Send)/.test(sent)) {
      check(false, `${f}: a line says we message customers: ${sent.trim().slice(0, 90)}`);
    }
  }
}
for (const f of ["index.html", "pricing/index.html", "google-reviews/index.html", "speed-to-lead/index.html", "websites/index.html", "llms.txt"]) {
  check(!/many owners/i.test(read(f)), `${f}: no "many owners" claims`);
}

// Legal pages keep the A2P quote
check(text(read("sms-consent.html")).includes("I agree to receive text messages from T&R Growth / ServiceMomentum about my inquiry"), "sms-consent.html: opt-in quote missing");
// Brand: Service Momentum only. Legal pages may name the company (T&R Growth LLC dba Service Momentum),
// use the registered A2P brand "T&R Growth / ServiceMomentum" (Ryan, Dec 10: revert optin), and quote
// real message text that names the company. Nothing else.
const LEGAL_TR_OK = /T&amp;R Growth \/ ServiceMomentum|T&amp;R Growth LLC dba Service Momentum|Service Momentum \(T&amp;R Growth LLC\)|T&amp;R Growth LLC \(Service Momentum\)/g;
for (const f of LEGAL) {
  const h = read(f);
  check(h.includes('class="site-head"') && h.includes('class="site-foot"'), `${f}: must use the site header and footer`);
  check(!/T&(amp;)?R\b/.test(h.replace(LEGAL_TR_OK, "")), `${f}: T&R outside the company name line`);
}
// "ServiceMomentum" (one word) only inside the registered A2P brand, and only on legal pages and the contact form.
const A2P_PAGES = new Set([...LEGAL, "contact.html"]);
for (const f of html) check(!/ServiceMomentum/.test(text(read(f)).replace(/servicemomentumsystems/gi, "").replace(A2P_PAGES.has(f) ? /T&R Growth \/ ServiceMomentum/g : /$^/g, "")), `${f}: "ServiceMomentum" as one word`);
// The registered A2P brand must be back on the legal pages (revert optin, Dec 10).
for (const f of LEGAL) check(read(f).includes("T&amp;R Growth / ServiceMomentum"), `${f}: registered A2P brand "T&R Growth / ServiceMomentum" missing`);
for (const f of html) check(!/Setup (from|starts at)/i.test(text(read(f))), `${f}: setup price wording is back`);
// Text-first offer: no setup amounts, old tier names, dashboard/login promises or texts sent to the lead
for (const f of html) {
  const t = text(read(f));
  check(!/setup[^.]{0,40}\$\d/i.test(t) && !/\$\d[\d,]*[^.]{0,30}setup/i.test(t.replace(/\$(49|149)\b[^.]{0,20} a month/g, "")), `${f}: a setup amount is on the page`);
  check(!/Tier [123]\b/.test(t), `${f}: old "Tier 1/2/3" names are back`);
  check(!/\b(Get Found|Bring Back) (plan|\$|\()/.test(t), `${f}: old plan names are back`);
  check(!/(log in to|login to|sign in to) (your|our|the) (dashboard|portal|account)|client (dashboard|portal)|your (dashboard|portal)(?! to)/i.test(t.replace(/no dashboard[^.]*/gi, "")), `${f}: dashboard or login promise`);
  check(!/instant text to (each|the) (new )?lead|the lead gets an instant|win-back messages/i.test(t), `${f}: text-to-the-lead wording is back`);
}
check(!/\$\s?2,000|\$\s?1,000/.test(read("brand.config.json") + read("llms.txt") + read("docs/BRAND.md")), "setup amounts in brand.config.json, llms.txt or BRAND.md");
check(read("pricing/index.html").includes(PRICE_LINE), "pricing: must say " + PRICE_LINE);
// Dec 12, Ryan: no truck cap anywhere; Calendly for booking, form still reachable on every page.
for (const f of [...html, "llms.txt", "brand.config.json", "PRODUCT.md", "docs/BRAND.md", "src/pages.mjs", "scripts/build.mjs"]) {
  check(!/\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:to|-|\u2013|\u2014)\s*(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*trucks?\b/i.test(read(f)), `${f}: truck cap wording is back`);
}
for (const f of html.filter((x) => !REDIRECTS.includes(x))) {
  const h = read(f);
  check(!/calendly\.com/.test(h.replaceAll(CALENDLY, "")), `${f}: Calendly link other than ${CALENDLY}`);
  check(/href="[^"]*contact\.html\?want=consultation">Send us your details</.test(h), `${f}: footer link to the form is missing`);
}
check(read("contact.html").includes(`href="${CALENDLY}">Pick a time for your call<`), "contact.html: Calendly button is missing");
// Dec 11, Ryan: Growth sells an auto reply to leads; every page that says so must say when it turns on.
for (const f of ["index.html", "pricing/index.html", "speed-to-lead/index.html", "llms.txt"]) {
  const t = read(f);
  if (/automatic (text )?reply/i.test(t)) check(/texting registration is approved/.test(t), `${f}: auto reply mentioned without "texting registration is approved"`);
  check(!/never text the lead|do not text the lead|not text a client's customers/i.test(t), `${f}: old "we never text the lead" wording is back`);
}
for (const f of [...html, "llms.txt"]) check(!/60,000|\$60k/i.test(read(f)), `${f}: no $60,000 claim`);

// No double-escaped entities (they show as raw text like "&ldquo;")
for (const f of tracked.filter((x) => /\.html$/.test(x) && existsSync(join(root, x)))) {
  check(!/&amp;[a-z]+;/.test(read(f)), `${f}: double-escaped entity shows as raw text`);
  for (const m of read(f).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    check(!/&[lr][sd]quo;|&amp;/.test(m[1]), `${f}: HTML entity inside JSON-LD`);
  }
}

// Settings
const cfg = read("js/config.js");
check(/formEndpoint: "https:\/\/formspree\.io\/f\/[A-Za-z0-9]+"/.test(cfg) || /formEndpoint: ""/.test(cfg), "js/config.js: formEndpoint must be a Formspree https URL or empty");
check(/tier1CheckoutUrl: "(https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]+)?"/.test(cfg), "js/config.js: tier1CheckoutUrl must be empty or a buy.stripe.com link");
for (const f of tracked.filter((x) => /\.(js|mjs|html|json|md|txt)$/.test(x) && existsSync(join(root, x)))) {
  check(!/\b(sk|rk)_(live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|AKIA[0-9A-Z]{16}/.test(read(f)), `${f}: looks like a secret key`);
}

// Brand colours
const css = read("styles.css").toLowerCase();
for (const c of RETIRED_COLORS) check(!css.includes(c) && !marketing.some((f) => read(f).toLowerCase().includes(c)), `retired colour ${c} is back`);

// Sitemap, robots, llms.txt
const sm = read("sitemap.xml");
for (const f of [...marketing, ...LEGAL]) check(sm.includes(`<loc>${urlOf(f)}</loc>`), `sitemap.xml: missing ${urlOf(f)}`);
// /onboarding/ redirect page (keeps ?plan=...&session_id=... from Stripe), built by scripts/build.mjs.
{
  const f = "onboarding/index.html";
  check(existsSync(join(root, f)), f + ": missing (build must write the /onboarding redirect)");
  if (existsSync(join(root, f))) {
    const h = read(f);
    const target = "https://zentradesk-middleware-production.up.railway.app/onboarding";
    check(h.includes('<meta name="robots" content="noindex, nofollow" />'), f + ": must be noindex, nofollow");
    check(h.includes('window.location.replace("' + target + '" + window.location.search'), f + ": JS redirect must keep the query string");
    check(/<noscript>[\s\S]*?http-equiv="refresh"[^>]*zentradesk-middleware-production\.up\.railway\.app\/onboarding/.test(h), f + ": noscript meta refresh fallback missing");
    check(h.includes('id="onboarding-continue" href="' + target + '">Continue to onboarding<'), f + ": Continue to onboarding link missing");
    check(!/\$\s?\d/.test(text(h)), f + ": dollar amount on the page");
    check(!read("sitemap.xml").includes("/onboarding"), "sitemap.xml: the onboarding redirect must not be listed");
  }
}
check(read("robots.txt").includes(`Sitemap: ${SITE}/sitemap.xml`), "robots.txt: sitemap line");
const llms = read("llms.txt");
check(llms.startsWith("# Service Momentum") && !/\$\d/.test(llms) && !/Money List|Gavin|past-customers/i.test(llms) && !/T&R|TNR/.test(llms), "llms.txt: summary, no dollar amounts, no T&R, no Money List or Gavin");
check(read("CNAME").trim() === "servicemomentumsystems.com", "CNAME must stay servicemomentumsystems.com");

console.log(`\n${oks} checks passed, ${fails} failed\n`);
process.exit(fails ? 1 : 0);
