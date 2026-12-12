# STATUS: servicemomentumsystems.com site

Read first: github.com/rcummins1025-lab/sm-brain. Start at AGENTS.md. Business rules, brand, roles and approvals live there. For company facts, read knowledge/. If something here disagrees with sm-brain, sm-brain wins. Update facts there by PR.

Updated Dec 12, 2026 (PR #24 merged and live). Current state only. Older detail: `docs/status-history.md`.

## Where things stand
- PR #9 (rebuild) merged Dec 10 (bb616ad). Notes PRs #15, #17, #19, #21 and #23 merged Dec 11.
- Live: PR #18 (pitch, d1b7112), #20 (home text, d4b3aa1), #22 (3 plan cards on home and /pricing/, 8350580), all Dec 11.
  Ryan: keep Growth's auto reply to leads; it turns on once a client's texting registration is approved.
- PR #24 (Dec 12, Ryan) merged 00:30 UTC after "Service approved" (f433428): white/blue preview image, no truck cap,
  Calendly on every booking button. Pages deploy succeeded; live home and /contact/ checked.
- DNS: Squarespace to GitHub Pages; www and tnrgrowthagency.com 301 to apex.

## What the site sells (Dec 11 update, Ryan)
- No dollar amounts anywhere on the site. Plans say: an affordable one-time setup fee plus a simple
  monthly fee for hosting and support, quoted on your call. Stripe prices are not touched.
- Found: hosting, upkeep, small edits, Google Business Profile set up right, own review link
  (no lead email while emails are off). Growth: Found + owner lead text + auto reply to the lead (live, PR #22).
- Full system card (live) names follow-up and past-customer rebooking. Money List name stays off the site.

## Home (Dec 11 update)
- White first screen and header, blue headline and logo, centered "Book your free consultation" button.
- Headline: "You do great work, but your website doesn't show it." Lists custom website,
  Google Business Profile set up right, website leads sent to your phone. Google's stat with its link.
- "From first call to running" kept. "Instead of 4 tools" table replaced by
  "A website that brings in real local jobs" (found, easy to call, reviews on the site,
  leads to your phone on Growth) and "Built to pay for itself" (no numbers, walked through on the call).
- Reviews: the 5-star playbook, real Google reviews on their website, a labelled "Example layout" slot, no stars.
- About: "Built by people who have run home-service businesses" (owned and run home-service
  businesses and marketing agencies). No dollar figure. "Run by Ryan and AJ" and Gavin are gone.

## Buttons, header and form
- Main button everywhere: "Book your free consultation" opens calendly.com/servicemomentum/free-consultation
  (header, menu, hero, plans, bottom bar, footer). Menu and footer also link "Send us your details" to the form.
- Contact form: name, business name, phone, email, best time (required) and an optional note.
  Email is the reply-to. SMS opt-in box and wording, Privacy and Terms links, Formspree endpoint unchanged.
  No auto-texting: it stays off until Twilio A2P approval.
- Tap-to-call: `SITE.salesPhone` in `src/pages.mjs`, empty today. Header fits one line at 1180/1280px with a number.
- /contact/ has a "Pick a time for your call" Calendly button above the form. Form, SMS box and links untouched.

## Rules the checks enforce (`npm run validate`, 1031 checks)
- No dollar amounts, no "(at launch)", no em or en dashes, no Gavin, Money List or past customers, no $60,000, no truck cap.
- Google stat only in its exact wording and only with Google's link. Other % claims stay blocked.
- Contact form is exactly the 6 fields above; A2P SMS wording word for word; SMS box optional and unticked.
- No T&R Growth on marketing pages (only the A2P SMS wording and legal pages). No stars, fake reviews or client numbers. Auto reply always says "texting registration is approved".

## What's left
- Ryan: sales phone number. He sends a test email to hello@servicemomentumsystems.com (public in the footer); one test lead to the live form, with his OK.
- Search Console (sitemap, Change of Address) and Service Momentum's own Google Business Profile.

## Risks
- Found promises no lead email: Resend emails are off until Ryan says "emails on". Our own form still emails hello@ via Formspree.
- Growth lead texts need each client's own carrier approval (about a week or two). The site says so.
- Legal pages still describe a "demo request form" (trade, phone optional) and use hello@tnrgrowthagency.com.
  The new form asks for phone (required) and best time. Not changed here because the A2P registration points to them.
- Calendly bookings skip the form and SMS box; Service says it is a 15-minute call emailing hello@tnrgrowthagency.com.
- Preview image: old one may stay cached on Facebook, iMessage and LinkedIn until they re-read the page.
- "Reviews go right on your website": check every build really includes a reviews block before selling it.
- PR #22 sells an auto text reply to leads (switch off). sm-brain still says "we never text the owner's customers": update it.
