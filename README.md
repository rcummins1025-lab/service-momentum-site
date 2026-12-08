# Service Momentum marketing site

Static site for https://servicemomentumsystems.com, served by GitHub Pages
from the root of `main`. **Merging to `main` publishes the live site.**

## Edit the words
All marketing copy lives in `src/pages.mjs`. Then:

```
npm run build      # writes index.html, the service pages, contact.html, sitemap.xml
npm run validate   # honesty, brand, links, schema, form and SEO checks
npm run serve      # local preview at http://127.0.0.1:8000 (form posts to a local mock only)
```

Never edit the built HTML by hand. The legal pages (`privacy.html`,
`terms.html`, `sms-consent.html`) are not built; edit them directly and only
with Ryan's OK.

## Pages
| URL | Page |
| --- | --- |
| `/` | Home: the four things, proof, how it works, plans, review playbook, FAQ |
| `/google-maps/` | Google Maps and Business Profile |
| `/ai-search/` | Show up in AI answers (AEO) |
| `/google-reviews/` | The honest review playbook |
| `/speed-to-lead/` | Reply to every lead fast |
| `/websites/` | Websites (Tier 1) |
| `/past-customers/` | Bring Back (Tier 3) |
| `/pricing/` | Plans |
| `/contact.html` | Book a free call / free Google check (the form) |

## Settings
`js/config.js` is the one place for the form endpoint and the Tier 1 Stripe
link (`tier1CheckoutUrl`, empty until Ryan OKs a live link). Public values only.

## Rules
- Claim only what is live. Not live yet = tag it "Included at launch".
- No fake stats, no fake reviews, no guarantees. Made-up data says "Example".
- Never show a client's customer data.
- No T&R Growth or TNR outside the legal pages and the A2P SMS opt-in wording.
