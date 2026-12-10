# STATUS: servicemomentumsystems.com site

Updated Dec 10, 2026 (Service trim pass on the Adaptify home, PR #9; Claude was out of usage). Current state only.

## Where things stand
- PR #9 (`claude/sm-site-rebuild`): full rebuild. NOT merged; live site is old. Hold merge until hello@ gets mail.
- Merging `main` publishes the live site (GitHub Pages). Preview with the form off: private Claude page.

## Domain and tools
- Tool advice given Dec 9, nothing installed. Squarespace DNS straight to GitHub Pages, no Cloudflare; www and tnrgrowthagency.com 301 to apex (Dec 8). Detail in docs/status-history.md.

## Design (Dec 9 and 10)
- Headlines: Barlow Semi Condensed 800, self-hosted (~31 KB). Body: system font. No eyebrow labels.
- Home hero phone: lead text drops in once, Maps list, AI card below. Listings readable 360 to 1440 px.
- Gavin: no proof in the hero; one short "See it running for a real shop" section low on home, one line in llms.txt.
- Lighthouse phone (local, Service, Dec 10) home 99 to 100 / 100 / 100 / 100, LCP 1.4 s, CLS 0 (score moves 99 to 100 run to run).
- No pills, glows, blur, sparkle icons or filled number squares (Service, Dec 9). "Example" is plain uppercase, one label on the hero phone.
- One launch phrase everywhere: "(at launch)" on every not-live item, schema and llms.txt too. Validate fails on "Included at launch" or "many owners".
- Home phone: bottom button bar is hidden in CSS on home and shows only after the hero buttons scroll away (never with JS off).
- Home (Dec 10, Ryan): Adaptify-style order, trimmed. Hero, 3 steps, "Instead of 5 tools" table, plans, reviews,
  one real-shop example (Gavin), FAQ, closing call to action. Rise-in runs only as a section enters view;
  nothing is hidden by default, so print, full-page captures and no-JS show everything.
- Cut as repeats (Dec 10, Service): the 3 result boxes (and the count-up JS and CSS), the "Four things" board,
  the past-customers block (still on /past-customers/ and in the plans, table and FAQ), the table footer line
  about no app and no login (said again under the plans), and the "every plan gets a request" half of review step 2.
- Hero label is "Example: Your phone and an AI answer"; the AI card has no label of its own (validate allows one label).
- Headline (Dec 10, Ryan picked): "Get found, get more calls, and know who's due". The title, meta and og tags do not use the headline, so only the h1 changed. Validate fails if "get booked" comes back.
- Gavin screenshot loads right away (low priority) so a full-page capture without scrolling shows it.

## What the rebuild has
- 9 pages: home, Google Maps, AI answers, reviews, fast replies, websites, past customers, pricing, contact.
- Legal pages (privacy, terms, sms-consent) now use the same header and footer, built from `src/legal/`.
  Brand is Service Momentum; "T&R Growth LLC dba Service Momentum" only as the company name line.
- Built from `src/pages.mjs` by `npm run build`. Check with `npm run validate` (1031 checks).
- Plans: Found $49 / Growth $149 / Money List $497 a month (match Stripe, Dec 8). Setup has no number:
  "Setup is quoted on your call." Validate fails if a setup amount or "Setup from" comes back.
- Plan wording (Ryan, Dec 9): Found = website, Google profile, lead EMAIL (no texts), own review link
  + ready-to-send review request. Growth = + lead text to the owner, we ask every customer for a review
  after the job. Money List = + we organize the customer book, weekly text of who is due again.
- Review ask names Growth AND Money List. Reviews copy says only the review link and request are set up on day one.
- No app, dashboard, login or calendar for clients. Everything happens by text with the owner.
  Validate fails on "Tier 1/2/3", "dashboard" promises, "instant text to the lead", or a "we text/ask/send
  ... customers" line without "(at launch)" or "never".
- SEO: titles, descriptions, canonical, schema (ProfessionalService, Service, FAQPage, HowTo), sitemap.xml, robots.txt, llms.txt.
- Form posts to Formspree (public form ID in js/config.js). Tested on a mock only.
- Found "Start now" Stripe link is a placeholder until Ryan's yes.

## Not live yet (marked "at launch" on the site)
- Found: lead email (Resend emails are off until "emails on").
- Growth: lead text to the owner (needs carrier approval), review ask to every customer.
- Money List: customer book organizing and the weekly who's-due text to the owner (name, number, last job). Not built:
  middleware dueService.js has the in-app Due list only and says "Nothing here messages anyone" (main cf6711f).

## What's left
- Ryan's OK to merge, after hello@ is confirmed.
- LinkedIn (Dec 10, Ryan said OK): Organization schema on home and pricing has sameAs https://www.linkedin.com/company/service-momentum (page title reads "Service Momentum | LinkedIn"). Validate fails if it is removed.
- One test lead to the live form, with Ryan's OK.
- Search Console (sitemap, Change of Address after the 301) and Service Momentum's own Google Business Profile.

## Risks
- hello@servicemomentumsystems.com is not confirmed working.
- SMS opt-in box now reads "Service Momentum (T&R Growth LLC)" instead of the registered
  "T&R Growth / ServiceMomentum". Carriers may want the campaign's opt-in text updated to match. Ryan decides before merge.
- Legal pages still use hello@tnrgrowthagency.com until hello@servicemomentumsystems.com is confirmed. Sample texts on sms-consent still name T&R Growth LLC.
- Growth "we ask every customer for a review" means WE contact customers; how it is sent is not decided or built.
- No public phone number, so no Call button and no number on the first screen (the website playbook wants one).
