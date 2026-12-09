# STATUS: servicemomentumsystems.com site

Updated Dec 9, 2026 (design pass on PR #9). Current state only.

## Where things stand
- PR #9 (branch `claude/sm-site-rebuild`) has a full rebuild of the site. NOT merged.
- Hold the merge until Ryan confirms hello@servicemomentumsystems.com gets mail.
- Merging `main` publishes the live site (GitHub Pages, CNAME servicemomentumsystems.com).
- Live site still shows the old pages and old prices until this merges.
- Preview (form switched off): private Claude page Ryan can open.
- PR #10 (Impeccable skill, DESIGN.md, PRODUCT.md) is merged into this branch; `_config.yml` keeps notes and tools off the public site.

## Domain
- Squarespace DNS straight to GitHub Pages, no Cloudflare; www and tnrgrowthagency.com 301 to apex (Dec 8). Detail in docs/status-history.md.

## Design pass (Dec 9)
- Headlines use Barlow Semi Condensed 800, self-hosted (assets/fonts, ~31 KB, 800 preloaded). Body stays system font.
- Home first screen: bigger headline, example phone (new-lead text drops in once, off for reduced motion),
  AI answer card, and a real proof link to Gavin's site with a small thumbnail of its top (no customer data).
- "What we do" is now 4 link rows; the Gavin proof section is a navy band with his site in a browser frame.
- Eyebrow labels above headings removed on every page. Side-bar boxes replaced with full borders.
- Lighthouse phone (local): home, google-maps, pricing, contact all 100/100/100/100, LCP 1.2 s, CLS 0.
- DESIGN.md updated to match.

## What the rebuild has
- 9 pages: home, Google Maps, AI answers, reviews, fast replies, websites, past customers, pricing, contact.
- Legal pages (privacy, terms, sms-consent) now use the same header and footer, built from `src/legal/`.
  Brand is Service Momentum; "T&R Growth LLC dba Service Momentum" only as the company name line.
- Built from `src/pages.mjs` by `npm run build`. Check with `npm run validate` (1021 checks).
- Plans: Found $49 / Growth $149 / Money List $497 a month (match Stripe, Dec 8). Setup has no number:
  "Setup is quoted on your call." Validate fails if a setup amount or "Setup from" comes back.
- Text-first: the owner gets texts (new leads, review-ask list, daily list). No dashboard or login
  promised. We never text a client's customers; the owner taps to send from his own phone.
  Validate fails if "Tier 1/2/3", "dashboard" promises, or "instant text to the lead" come back.
- Features not live today are tagged "Included at launch".
- Proof: Gavin's Mini Split Cleaning screenshots (top of page only, no customer data).
- SEO: titles, descriptions, canonical, schema (ProfessionalService, Service, FAQPage, HowTo), sitemap.xml, robots.txt, llms.txt.
- Form posts to Formspree (public form ID in js/config.js). Tested on a mock only.
- Found "Start now" Stripe link is a placeholder until Ryan's yes.

## Not live yet (marked "at launch" on the site)
- Found: lead text to the owner (needs carrier approval of our texting number).
- Growth: weekly review-ask list, monthly report, call and text tracking.
- Money List: past-job import and the daily tap-to-send list. (The in-app Due list is live for Gavin, but the daily text is not built yet, so the site marks it "at launch".)

## What's left
- Ryan's OK to merge, after hello@ is confirmed.
- One test lead to the live form, with Ryan's OK.
- Search Console: submit sitemap, Change of Address after the 301.
- Service Momentum's own Google Business Profile.

## Risks
- hello@servicemomentumsystems.com is not confirmed working.
- SMS opt-in box now reads "Service Momentum (T&R Growth LLC)" instead of the registered
  "T&R Growth / ServiceMomentum". Carriers may want the campaign's opt-in text updated to match. Ryan decides before merge.
- Legal pages still use hello@tnrgrowthagency.com until hello@servicemomentumsystems.com is confirmed.
- Sample texts on sms-consent quote the real sent text, which still names T&R Growth LLC.
- Gavin proof still uses the same 2 screenshots of his public site; no new screens taken.
- No public phone number, so no Call button and no number on the first screen (the website playbook wants one).
- Legal pages checked at 390px on Dec 9: no sideways scroll.
