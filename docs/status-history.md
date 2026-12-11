# Status history (site)

Older STATUS.md detail, newest first.

### Dec 10, moved from STATUS.md on Dec 11

#### Where things stand
- PR #9 (`claude/sm-site-rebuild`): full rebuild. NOT merged; live site is old. Hold merge until hello@ gets mail.
- Merging `main` publishes the live site (GitHub Pages). Preview with the form off: private Claude page.
- Squarespace DNS straight to GitHub Pages, no Cloudflare; www and tnrgrowthagency.com 301 to apex (Dec 8).

#### Design (Dec 9 and 10)
- Headlines: Barlow Semi Condensed 800, self-hosted (~31 KB). Body: system font. No eyebrow labels.
- Home hero phone (Dec 10, Service): Messages-style screen, one incoming lead text with fake info (555-0142), plain caption "Example with made-up info: on Growth ... (at launch)". No Maps or AI card in the hero. Readable 360 to 1440 px.
- Gavin: no proof in the hero; one short "See it running for a real shop" section low on home, one line in llms.txt.
- Lighthouse phone (local, Dec 10) home 99 to 100 / 100 / 100 / 100, LCP 1.4 s, CLS 0.
- No pills, glows, blur, sparkle icons or filled number squares. Home has no Example pill; the hero phone uses a plain made-up-info caption.
- One launch phrase everywhere: "(at launch)" on every not-live item, schema and llms.txt too. Validate fails on "Included at launch" or "many owners".
- Home phone: bottom button bar is hidden in CSS on home and shows only after the hero buttons scroll away (never with JS off).
- Home (Dec 10, Ryan): Adaptify-style order, trimmed. Hero, 3 steps, "Instead of 5 tools" table, plans, reviews,
  one real-shop example (Gavin), FAQ, closing call to action. Rise-in runs only as a section enters view;
  nothing is hidden by default, so print, full-page captures and no-JS show everything.
- Cut as repeats (Dec 10, Service): the 3 result boxes (and the count-up JS and CSS), the "Four things" board,
  the past-customers block (still on /past-customers/ and in the plans, table and FAQ), the table footer line
  about no app and no login (said again under the plans), and the "every plan gets a request" half of review step 2.
- Headline (Dec 10, Ryan picked "more calls"): "Get found, get more calls, and know who's due". Validate blocks "get booked".

#### What the rebuild has
- 9 pages: home, Google Maps, AI answers, reviews, fast replies, websites, past customers, pricing, contact.
- Legal pages built from `src/legal/`. "Revert optin" (Ryan via Service, Dec 10): the opt-in box, sms-consent quote and
  brand lines on legal pages use the registered "T&R Growth / ServiceMomentum", word for word as main. Marketing pages: Service Momentum only.
- Built from `src/pages.mjs` by `npm run build`. Check with `npm run validate` (1049 checks).
- Plans: Found $49 / Growth $149 / Money List $497 a month (match Stripe, Dec 8). Setup has no number:
  "Setup is quoted on your call." Validate blocks any setup amount.
- Plan wording (Ryan, Dec 9): Found = website, Google profile, lead EMAIL (no texts), own review link
  + ready-to-send review request. Growth = + lead text to the owner, we ask every customer for a review
  after the job. Money List = + we organize the customer book, weekly text of who is due again.
- No app, dashboard, login or calendar for clients. Everything happens by text with the owner.
  Validate fails on "Tier 1/2/3", "dashboard" promises, "instant text to the lead", or a "we text/ask/send
  ... customers" line without "(at launch)" or "never".
- SEO: titles, canonical, schema, sitemap, robots, llms.txt. Form posts to Formspree (tested on a mock only).
- Found "Start now" Stripe link is a placeholder until Ryan's yes.

#### Not live yet (marked "at launch" on the site)
- Found: lead email (Resend emails are off until "emails on").
- Growth: lead text to the owner (needs carrier approval), review ask to every customer.
- Money List: customer book organizing and the weekly who's-due text to the owner (name, number, last job). Not built:
  middleware dueService.js has the in-app Due list only and says "Nothing here messages anyone" (main cf6711f).

#### What's left
- Ryan's OK to merge, after hello@ is confirmed.
- LinkedIn sameAs on home and pricing schema (Service says Ryan OK'd it Dec 10). Validate keeps it.
- One test lead to the live form, with Ryan's OK.
- Search Console (sitemap, Change of Address) and Service Momentum's own Google Business Profile.

#### Risks
- hello@servicemomentumsystems.com is not confirmed working.
- Legal pages still use hello@tnrgrowthagency.com until hello@servicemomentumsystems.com is confirmed. Sample texts on sms-consent still name T&R Growth LLC.
- Growth "we ask every customer for a review" means WE contact customers; how it is sent is not decided or built.
- No public phone number, so no Call button and no number on the first screen (the website playbook wants one).

### Dec 8, moved from STATUS.md on Dec 9

#### Domain (checked Dec 8 afternoon, public DNS)
- Nameservers for both domains are Squarespace. Cloudflare is not in front of either.
- Apex A/AAAA are GitHub Pages' 4 + 4 addresses; www is a CNAME to rcummins1025-lab.github.io.
- Service: https apex 200, www 301 to apex, tnrgrowthagency.com 301 to apex. No loop.
- Service saw http://servicemomentumsystems.com return 500 with "server: Pingora".
  Pingora is Cloudflare's proxy, and this domain doesn't use Cloudflare, so that 500
  most likely came from the tester's own network path. Unverified: this sandbox can't
  send plain http. Expected answer: 301 to https from "server: GitHub.com".
- If a clean retest still shows 500, the one setting to look at is GitHub repo
  Settings > Pages > "Enforce HTTPS" (should be ticked). No DNS change needed.


