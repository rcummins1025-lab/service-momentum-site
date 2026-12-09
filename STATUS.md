# STATUS: servicemomentumsystems.com site

Updated Dec 8, 2026 (text-first offer PR on top of PR #9). Current state only.

## Where things stand
- PR #9 (branch `claude/sm-site-rebuild`) has a full rebuild of the site. NOT merged.
- Hold the merge until Ryan confirms hello@servicemomentumsystems.com gets mail.
- Merging `main` publishes the live site (GitHub Pages, CNAME servicemomentumsystems.com).
- Live site still shows the old pages and old prices until this merges.
- Preview (form switched off): private Claude page Ryan can open.
- `main` now has PR #10 (merged Dec 8 on Ryan's "merge 10"): the Impeccable design
  skill (`.claude/`), `DESIGN.md` and `PRODUCT.md`. Merged into this branch; no page
  changes. `_config.yml` keeps all four notes/tool paths off the public site:
  `src`, `DESIGN.md`, `PRODUCT.md`, `STATUS.md` (plus `.claude`, `docs`, `scripts`).

## Domain (checked Dec 8 afternoon, public DNS)
- Nameservers for both domains are Squarespace. Cloudflare is not in front of either.
- Apex A/AAAA are GitHub Pages' 4 + 4 addresses; www is a CNAME to rcummins1025-lab.github.io.
- Service: https apex 200, www 301 to apex, tnrgrowthagency.com 301 to apex. No loop.
- Service saw http://servicemomentumsystems.com return 500 with "server: Pingora".
  Pingora is Cloudflare's proxy, and this domain doesn't use Cloudflare, so that 500
  most likely came from the tester's own network path. Unverified: this sandbox can't
  send plain http. Expected answer: 301 to https from "server: GitHub.com".
- If a clean retest still shows 500, the one setting to look at is GitHub repo
  Settings > Pages > "Enforce HTTPS" (should be ticked). No DNS change needed.

## What the rebuild has
- 9 pages: home, Google Maps, AI answers, reviews, fast replies, websites, past customers, pricing, contact.
- Legal pages (privacy, terms, sms-consent) now use the same header and footer, built from `src/legal/`.
  Brand is Service Momentum; "T&R Growth LLC dba Service Momentum" only as the company name line.
- Built from `src/pages.mjs` by `npm run build`. Check with `npm run validate` (849 checks, incl. no raw entities like "&amp;ldquo;").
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
- Confirm hello@servicemomentumsystems.com gets mail.

## Risks
- hello@servicemomentumsystems.com is not confirmed working.
- SMS opt-in box now reads "Service Momentum (T&R Growth LLC)" instead of the registered
  "T&R Growth / ServiceMomentum". Carriers may want the campaign's opt-in text updated to match. Ryan decides before merge.
- Legal pages still use hello@tnrgrowthagency.com until hello@servicemomentumsystems.com is confirmed.
- Sample texts on sms-consent quote the real sent text, which still names T&R Growth LLC.
- 390px phone check of the legal pages not run here (no browser in this sandbox). Unverified.
- Gavin proof still uses the same 2 screenshots of his public site; no new screens taken.

- No public phone number, so the phone bar has no Call button.
