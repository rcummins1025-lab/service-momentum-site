# STATUS: servicemomentumsystems.com site

Updated Dec 11, 2026 (sales pitch update, branch `claude/site-pitch-update`). Current state only.
Older detail: `docs/status-history.md`.

## Where things stand
- PR #9 (the rebuild) is merged and live (Dec 10).
- Sales pitch update (Dec 11, Ryan) is in a PR waiting for Service review. Not merged.
- Merging `main` publishes the live site (GitHub Pages).
- Squarespace DNS straight to GitHub Pages, no Cloudflare; www and tnrgrowthagency.com 301 to apex.

## What the site sells (Dec 11, matches the sales deck)
- Step 1: a custom website build, one-time price quoted on a free 15-minute call. No amount on the site.
- Step 2: a monthly plan. Found $49 (hosting, upkeep, Google Business Profile set up right,
  own review link; no lead email while emails are off). Growth $149 (everything in Found + a lead text to the owner).
- Money List ($497) and the past-customers page are off the public site: nothing in it is built.
- Prices match Stripe ($49 / $149). The deck calls the plans Basic / Instant Response; the site keeps Found / Growth.

## Home (Dec 11)
- Headline: "You do great work, but your website doesn't show it."
- First screen lists: custom website, Google Business Profile set up right, website leads sent to your phone.
- Google's stat, word for word, with a link to Google's page (support.google.com/business/answer/10515606).
- "Run by Ryan and AJ" section. The Gavin section and screenshots are gone (shown live on sales calls).
- Order: hero, 3 steps, "Instead of 4 tools" table, plans, reviews, Ryan and AJ, FAQ, closing call to action.

## Buttons, header and form
- Main button everywhere: "Get your free Google check" (header, menu, hero, plans, bottom bar, footer).
- Contact page: 3 fields (name, phone, optional note). SMS opt-in box and its wording, Privacy and Terms links unchanged.
- Tap-to-call: one setting, `SITE.salesPhone` in `src/pages.mjs`. Empty today, so no number shows anywhere.
  Once set, every page gets a call link in the header and a Call button in the phone bottom bar.
  Header stays on one line (Service review, Dec 11): full number at 560 to 759px and 1340px+, a short "Call" link elsewhere.
- No Calendly yet. If Ryan sends a link, it can replace or sit beside the form.

## Rules the checks enforce (`npm run validate`, 952 checks)
- No "(at launch)", no em or en dashes, no Gavin, Money List, past customers or $497 on public pages.
- Google stat only in its exact wording and only with Google's link. Other % claims stay blocked.
- Contact form is exactly name, phone, note; A2P SMS wording word for word; SMS box optional and unticked.
- No T&R Growth on marketing pages (only the A2P SMS wording and legal pages). No fake reviews or client numbers.

## What's left
- Ryan: the sales phone number (one setting), and a Calendly link if he wants one.
- Ryan's OK to merge after Service review.
- One test lead to the live form, with Ryan's OK.
- Search Console (sitemap, Change of Address) and Service Momentum's own Google Business Profile.

## Risks
- Found no longer promises a lead email (Dec 11): lead emails (Resend) are off until Ryan says "emails on".
  Add it back to Found when they are on. Our own contact form still emails hello@ through Formspree.
- Growth lead texts need each client's own carrier approval (about a week or two). The site says so.
- Legal pages still describe the old "demo request form" (business name, email, trade, phone optional)
  and use hello@tnrgrowthagency.com. Not changed here because the A2P registration points to them.
- The deck promises an auto text back to the customer on Instant Response. The site does not (it is off).
