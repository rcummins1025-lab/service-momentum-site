# STATUS: servicemomentumsystems.com site

Updated Dec 8, 2026 (domain check added). Current state only.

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
- Built from `src/pages.mjs` by `npm run build`. Check with `npm run validate` (849 checks, incl. no raw entities like "&amp;ldquo;").
- Plans: $50 / $150 / $497 a month, "Setup from $2,000". No other prices.
- Features not live today are tagged "Included at launch".
- Proof: Gavin's Mini Split Cleaning screenshots (top of page only, no customer data).
- SEO: titles, descriptions, canonical, schema (ProfessionalService, Service, FAQPage, HowTo), sitemap.xml, robots.txt, llms.txt.
- Lighthouse phone: 100 / 100 / 100 / 100 on every page (local test).
- Form posts to Formspree (public form ID in js/config.js). Tested on a mock only.

## Not live yet (marked "at launch" on the site)
- Tier 2: instant text to new leads, review requests, monthly report.
- Tier 3: past-customer import, win-back. (The Due list is live for Gavin and marked live.)

## What's left
- Ryan's OK to merge, after hello@ is confirmed.
- One test lead to the live form, with Ryan's OK.
- Tier 1 "Start now" Stripe link: placeholder. Set `tier1CheckoutUrl` only after Ryan's yes.
- Search Console: submit sitemap, Change of Address after the 301.
- Service Momentum's own Google Business Profile.
- Confirm hello@servicemomentumsystems.com gets mail.
- Close old PR #8 (replaced by this one).

## Risks
- hello@servicemomentumsystems.com is not confirmed working.
- SMS opt-in box keeps the A2P-registered wording with "T&R Growth". Changing it needs re-registration.
- privacy, terms and sms-consent pages are unchanged (still T&R Growth and the old email).
- Live Stripe links may still charge old prices ($49/$149/$497).
- Footer says "Based in Maine" (kept on purpose for now).
- No public phone number, so the phone bar has no Call button.
