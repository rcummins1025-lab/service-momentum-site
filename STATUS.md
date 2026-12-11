# STATUS: servicemomentumsystems.com site

Read first: github.com/rcummins1025-lab/sm-brain. Start at AGENTS.md. Business rules, brand, roles and approvals live there. For company facts, read knowledge/. If something here disagrees with sm-brain, sm-brain wins. Update facts there by PR.

Updated Dec 11, 2026 (PR #18 merged and live). Current state only. Older detail: `docs/status-history.md`.

## Where things stand
- PR #9 (the rebuild) merged Dec 10 by Service (bb616ad) on Ryan's "merge 9"; live. PRs #15 and #17 (notes) merged Dec 11.
- PR #18 (sales pitch update) merged Dec 11 21:22 UTC after "Service approved" and Ryan's go-ahead (d1b7112). Pages deploy
  succeeded; live home shows the white first screen and "Book your free consultation"; live contact form has the 6 fields.
- Squarespace DNS straight to GitHub Pages, no Cloudflare; www and tnrgrowthagency.com 301 to apex.

## What the site sells (Dec 11 update, Ryan)
- No dollar amounts anywhere on the site. Plans say: an affordable one-time setup fee plus a simple
  monthly fee for hosting and support, quoted on your call. Stripe prices are not touched.
- Found: hosting, upkeep, small edits, Google Business Profile set up right, own review link
  (no lead email while emails are off). Growth: everything in Found + a lead text to the owner.
- Money List and past-customers are off the site. Deck says Basic / Instant Response; site keeps Found / Growth.

## Home (Dec 11 update)
- White first screen, blue headline, centered "Book your free consultation" button. White header,
  blue logo straight on white (no badge).
- Headline: "You do great work, but your website doesn't show it." Lists custom website,
  Google Business Profile set up right, website leads sent to your phone. Google's stat with its link.
- "From first call to running" kept. "Instead of 4 tools" table replaced by
  "A website that brings in real local jobs" (found, easy to call, reviews on the site,
  leads to your phone on Growth) and "Built to pay for itself" (no numbers, walked through on the call).
- Reviews: the 5-star review playbook, and real Google reviews placed on their website.
  A labelled "Example layout" slot, no stars, no made-up reviews.
- About: "Built by people who have run home-service businesses" (owned and run home-service
  businesses and marketing agencies). No dollar figure. "Run by Ryan and AJ" and Gavin are gone.

## Buttons, header and form
- Main button everywhere: "Book your free consultation" (header, menu, hero, plans, bottom bar, footer).
- Contact form: name, business name, phone, email, best time (required) and an optional note.
  Email is the reply-to. SMS opt-in box and wording, Privacy and Terms links, Formspree endpoint unchanged.
  No auto-texting: it stays off until Twilio A2P approval.
- Tap-to-call: one setting, `SITE.salesPhone` in `src/pages.mjs`. Empty today, so no number shows.
  Header stays on one line at 1180 and 1280px with a number set (checked with a test number, then cleared).
- No Calendly yet. If Ryan sends a link, it can replace or sit beside the form.

## Rules the checks enforce (`npm run validate`, 966 checks)
- No dollar amounts, no "(at launch)", no em or en dashes, no Gavin, Money List or past customers, no $60,000.
- Google stat only in its exact wording and only with Google's link. Other % claims stay blocked.
- Contact form is exactly the 6 fields above; A2P SMS wording word for word; SMS box optional and unticked.
- No T&R Growth on marketing pages (only the A2P SMS wording and legal pages). No stars, fake reviews or client numbers.

## What's left
- Ryan: the sales phone number (one setting), and a Calendly link if he wants one.
- Ryan sends a test email to hello@servicemomentumsystems.com (public in the footer); one test lead to the live form, with his OK.
- Search Console (sitemap, Change of Address) and Service Momentum's own Google Business Profile.

## Risks
- Found promises no lead email: Resend emails are off until Ryan says "emails on". Our own form still emails hello@ via Formspree.
- Growth lead texts need each client's own carrier approval (about a week or two). The site says so.
- Legal pages still describe a "demo request form" (trade, phone optional) and use hello@tnrgrowthagency.com.
  The new form asks for phone (required) and best time. Not changed here because the A2P registration points to them.
- "Reviews go right on your website": check every build really includes a reviews block before selling it.
- The deck promises an auto text back to the customer on Instant Response. The site does not (it is off).
