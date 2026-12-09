/**
 * Every word on the marketing pages lives here. scripts/build.mjs turns it
 * into HTML. Rules (from docs/OPERATOR.md and Ryan, Dec 7 2026):
 * - Claim only what is live today. Anything not live yet is tagged with
 *   LAUNCH ("Included at launch").
 * - No fake stats, no fake reviews, no "AI does it all". Made-up data is
 *   always labelled "Example".
 * - Never show a client's customer data.
 * - Prices: $49 / $149 / $497 a month. Setup has no number: "One-time setup, quoted on your free call."
 */

export const SITE = {
  url: "https://servicemomentumsystems.com",
  email: "hello@servicemomentumsystems.com",
  proofUrl: "https://www.gavinsminisplitcleaning.com"
};

const LAUNCH = `<span class="tag tag-launch">Included at launch</span>`;
const EXAMPLE = `<span class="tag tag-example">Example</span>`;

const ORG_ID = SITE.url + "/#org";

const orgSchema = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Service Momentum",
  url: SITE.url + "/",
  logo: SITE.url + "/assets/sm-logo-512.png",
  image: SITE.url + "/assets/og-image.png",
  email: SITE.email,
  description:
    "A done-for-you growth system for home-service businesses running 1 to 5 trucks: get found on Google Maps and in AI answers, get more 5-star Google reviews, and reply to every new lead fast.",
  slogan: "Get found. Get reviewed. Get back to every lead first.",
  address: { "@type": "PostalAddress", addressLocality: "Kittery", addressRegion: "ME", addressCountry: "US" },
  areaServed: { "@type": "Country", name: "United States" },
  priceRange: "$49 to $497 per month",
  knowsAbout: [
    "Google Business Profile management",
    "Local SEO for home-service businesses",
    "Answer engine optimization",
    "Google review generation",
    "Speed to lead",
    "Websites for contractors"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Service Momentum plans",
    itemListElement: TIERS.map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.blurb,
      priceCurrency: "USD",
      price: String(t.price),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(t.price),
        priceCurrency: "USD",
        unitCode: "MON",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" }
      }
    }))
  }
});

const serviceSchema = (name, path, description, serviceType) => ({
  "@type": "Service",
  name,
  serviceType,
  description,
  url: SITE.url + "/" + path,
  provider: { "@id": ORG_ID, "@type": "ProfessionalService", name: "Service Momentum", url: SITE.url + "/" },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", name: "Home-service businesses with 1 to 5 trucks" }
});

/* ---------- Tiers (one source for cards and schema) ---------- */
var TIERS = [
  {
    id: "tier1",
    name: "Tier 1: Website",
    short: "Website",
    price: 49,
    blurb: "A fast website built to get calls, with hosting and upkeep included.",
    items: [
      "A fast, phone-first website built to get calls",
      "Hosting included",
      "Upkeep, fixes and small edits",
      "Built so Google and AI tools can read it",
      "You own your domain"
    ],
    cta: "start"
  },
  {
    id: "tier2",
    name: "Tier 2: Get Found",
    short: "Get Found",
    price: 149,
    pick: true,
    blurb: "Everything in Tier 1, plus Google Business Profile upkeep. A text to your phone for every new lead, instant lead replies, review requests and a monthly report are included at launch.",
    items: [
      "Everything in Tier 1",
      "Google Business Profile upkeep",
      `A text to your phone for every new website lead ${LAUNCH}`,
      `An instant text to each new lead from your own business number ${LAUNCH}`,
      `Review requests after each job ${LAUNCH}`,
      `A plain monthly report ${LAUNCH}`
    ],
    cta: "call"
  },
  {
    id: "tier3",
    name: "Tier 3: Bring Back",
    short: "Bring Back",
    price: 497,
    blurb: "Everything in Tier 2, plus a Due list of who is due for service, your past customers loaded in, and win-back messages written with AI help and reviewed by us. The Due list is live today; the import and win-back messages are included at launch.",
    items: [
      "Everything in Tier 2",
      `Your past customers loaded in ${LAUNCH}`,
      `A Due list: who is due for service and when`,
      `Win-back messages written with AI help, every message reviewed by us ${LAUNCH}`
    ],
    cta: "call"
  }
];

function tierCards(rel, headingLevel = "h3") {
  return `<div class="tiers">${TIERS.map(
    (t) => `<article class="tier${t.pick ? " tier-pick" : ""}" id="${t.id}">
  ${t.pick ? '<p class="tier-flag">Best place to start</p>' : ""}
  <${headingLevel} class="tier-name">${t.name}</${headingLevel}>
  <p class="tier-price"><span class="num">$${t.price}</span><span>/month</span></p>
  <p class="tier-blurb">${t.blurb}</p>
  <ul class="checks">${t.items.map((i) => `<li>${i}</li>`).join("")}</ul>
  ${
    t.cta === "start"
      ? `<a class="btn btn-block" data-checkout="tier1" href="${rel}contact.html?want=tier1">Start now</a>`
      : `<a class="btn btn-block btn-ghost" href="${rel}contact.html?want=call&amp;plan=${t.id}">Book a free call</a>`
  }
</article>`
  ).join("")}</div>
<p class="tier-note"><strong>One-time setup, quoted on your free call.</strong> It depends on the tier and what we build.</p>
<p class="tier-note"><span class="tag tag-launch">Included at launch</span> means it is part of the plan and we are finishing it now. We switch it on for your business once it is ready and, for texts, once your own texting number is approved by the phone carriers. On the call we tell you exactly what is on today.</p>`;
}

function ctaBand(rel, title = "See how you look on Google today", text = "On a free 15-minute call we pull up your business on Google Maps, in AI answers and in reviews, next to the shops near you. You leave with a short list of fixes, whether you work with us or not.") {
  return `<section class="band cta-band">
  <div class="wrap narrow center">
    <h2>${title}</h2>
    <p>${text}</p>
    <div class="btn-row center">
      <a class="btn btn-big" href="${rel}contact.html?want=google-check">Get your free Google check</a>
      <a class="btn btn-big btn-ghost-light" href="${rel}contact.html?want=call">Book a free call</a>
    </div>
  </div>
</section>`;
}

function proofBlock(rel) {
  return `<section class="band proof" id="proof">
  <div class="wrap proof-grid">
    <div class="proof-copy">
      <p class="kicker">Proof, not promises</p>
      <h2>Partnered with Gavin&rsquo;s Mini Split Cleaning in Maine, where the system runs every day.</h2>
      <p>Gavin cleans mini-splits across York County, Maine and the New Hampshire Seacoast. We built and run his website and the system behind it. It is the same system we set up for you.</p>
      <p><a class="link-arrow" href="${SITE.proofUrl}" rel="noopener" target="_blank">See Gavin&rsquo;s live site</a></p>
      <p class="fine">These are screenshots of Gavin&rsquo;s public website. We never show a client&rsquo;s customer data.</p>
    </div>
    <div class="proof-shots">
      <a href="${SITE.proofUrl}" rel="noopener" target="_blank" class="shot shot-desk" aria-label="Gavin's Mini Split Cleaning website, opens in a new tab">
        <img src="${rel}assets/proof/gavin-desktop.webp" srcset="${rel}assets/proof/gavin-desktop-632.webp 632w, ${rel}assets/proof/gavin-desktop.webp 1200w" sizes="(max-width: 760px) 92vw, 560px" width="1200" height="760" loading="lazy" decoding="async" alt="Screenshot of the Gavin's Mini-Split Cleaning website on a computer: the headline reads Professional mini-split cleaning in York County, Maine and the NH Seacoast, with prices, a Request a Cleaning button and a photo of a unit being cleaned." />
      </a>
      <a href="${SITE.proofUrl}" rel="noopener" target="_blank" class="shot shot-phone" aria-label="Gavin's Mini Split Cleaning website on a phone, opens in a new tab">
        <img src="${rel}assets/proof/gavin-phone-243.webp" srcset="${rel}assets/proof/gavin-phone-243.webp 243w, ${rel}assets/proof/gavin-phone.webp 486w" sizes="160px" width="486" height="900" loading="lazy" decoding="async" alt="Screenshot of the same website on a phone, with Call, Text and Request a Cleaning buttons fixed at the bottom of the screen." />
      </a>
    </div>
  </div>
</section>`;
}

function pageHead(kicker, h1, lead, rel, extra = "") {
  return `<section class="page-head">
  <div class="wrap narrow">
    <p class="kicker">${kicker}</p>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    <div class="btn-row">
      <a class="btn btn-big" href="${rel}contact.html?want=google-check">Get your free Google check</a>
      <a class="btn btn-big btn-ghost-light" href="${rel}contact.html?want=call">Book a free call</a>
    </div>
    ${extra}
  </div>
</section>`;
}

function answer(text) {
  return `<div class="answer"><p class="answer-label">Short answer</p><p>${text}</p></div>`;
}

function related(rel, skip) {
  const all = [
    ["google-maps/", "Get found on Google Maps", "Keep your Google Business Profile full, fresh and correct."],
    ["ai-search/", "Show up in AI answers", "Make your business easy for ChatGPT and Google AI to find and trust."],
    ["google-reviews/", "Get more 5-star reviews", "Ask every happy customer, the honest way."],
    ["speed-to-lead/", "Reply to every lead fast", "A new lead hears back fast, not hours later."],
    ["websites/", "A website built to get calls", "Fast on phones, easy to read, yours to keep."],
    ["past-customers/", "Bring back past customers", "See who is due and win them back. Tier 3."]
  ].filter(([p]) => p !== skip);
  return `<section class="band">
  <div class="wrap">
    <h2 class="h-small">The rest of the system</h2>
    <ul class="mini-cards">${all
      .map(([p, t, d]) => `<li><a href="${rel}${p}"><strong>${t}</strong><span>${d}</span></a></li>`)
      .join("")}</ul>
  </div>
</section>`;
}

/* ---------- Home ---------- */
const HOME_FAQ = [
  {
    q: "What is Service Momentum?",
    a: "Service Momentum is a done-for-you growth system for home-service businesses running 1 to 5 trucks. We help you get found on Google Maps and in AI answers like ChatGPT and Google AI, get more 5-star Google reviews, and reply to every new lead fast. We set it up and run it for you."
  },
  {
    q: "Who is it for?",
    a: "Owner-run home-service businesses with 1 to 5 trucks: HVAC and mini-split, plumbing, water heaters, boilers, electrical, chimney, septic, tree work and similar trades. It fits best if you already do good work and want more people to find you and call you."
  },
  {
    q: "How much does it cost?",
    a: "Plans are $49, $149 or $497 a month. Tier 1 is your website with hosting and upkeep. Tier 2 adds Google Business Profile upkeep, lead alerts, review requests and fast lead replies. Tier 3 adds the past-customer system. One-time setup, quoted on your free call. See the <a href=\"pricing/\">pricing page</a>."
  },
  {
    q: "Do you guarantee rankings, leads or reviews?",
    a: "No. Nobody can honestly promise a spot on Google Maps or in an AI answer, and we never will. What we do is fix and keep up the things Google and AI tools look at, and make it easy for happy customers to leave a review."
  },
  {
    q: "Does AI send messages to my customers on its own?",
    a: "No. In Tier 3 we use AI to help write win-back messages, and every message is reviewed by us before it goes out. Lead alerts and review requests are plain, set messages, not AI."
  },
  {
    q: "Do I own my website and domain?",
    a: "You own your domain. Hosting is included in every plan, so there is no separate hosting bill."
  },
  {
    q: "Do I have to switch from Jobber, Housecall Pro or QuickBooks?",
    a: "No. We are not a CRM and we do not replace your job software or your books. You keep what you use today."
  },
  {
    q: "What happens on the free Google check?",
    a: "It is a 15-minute call. We search for your service and town the way a customer would, then look at your Google Maps listing, your reviews and what AI tools say, next to the shops near you. You get a short list of fixes either way."
  },
  {
    q: "Where do you work?",
    a: "We are based in Maine and work with home-service owners anywhere in the US. Everything is done remotely."
  }
];

const home = {
  file: "index.html",
  path: "",
  crumb: "Home",
  title: "Get Found on Google Maps and AI Answers | Service Momentum",
  ogTitle: "Service Momentum: get found, get reviewed, reply first",
  description:
    "Done-for-you growth for 1 to 5 truck home-service businesses: show up on Google Maps and AI answers, get more 5-star reviews, reply to every lead fast.",
  faq: HOME_FAQ,
  schema: () => [
    orgSchema(),
    {
      "@type": "WebSite",
      "@id": SITE.url + "/#site",
      url: SITE.url + "/",
      name: "Service Momentum",
      publisher: { "@id": ORG_ID }
    }
  ],
  body: (rel, { faqHtml }) => `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="kicker">For home-service owners running 1 to 5 trucks</p>
      <h1>Get found on Google Maps and in AI answers.</h1>
      <p class="lead">A done-for-you growth system. We get your business showing up where people search, help you win more 5-star reviews, and make sure every new lead hears back fast. You keep running jobs.</p>
      <div class="btn-row">
        <a class="btn btn-big" href="contact.html?want=google-check">Get your free Google check</a>
        <a class="btn btn-big btn-ghost-light" href="contact.html?want=call">Book a free call</a>
      </div>
      <p class="hero-note">15 minutes. We show you how you look next to the shops near you. No pressure.</p>
    </div>
    <div class="hero-art" aria-label="Examples of what we work on, with made-up businesses">
      <div class="card-x card-maps">
        <p class="card-top"><span class="pin" aria-hidden="true"></span> heating repair near me ${EXAMPLE}</p>
        <ol class="maps-list">
          <li class="you"><strong>Your Business Name</strong><span class="stars" aria-hidden="true">★★★★★</span><span class="muted">Open now · Heating contractor</span><span class="chip">Call</span></li>
          <li><strong>Other Heating Co.</strong><span class="stars dim" aria-hidden="true">★★★★☆</span><span class="muted">Closes 5 PM</span></li>
          <li><strong>Another HVAC Shop</strong><span class="stars dim" aria-hidden="true">★★★☆☆</span><span class="muted">Hours not listed</span></li>
        </ol>
      </div>
      <div class="card-x card-ai">
        <p class="card-top"><span class="spark" aria-hidden="true"></span> AI answer ${EXAMPLE}</p>
        <p class="ai-q">Who cleans mini-splits near me?</p>
        <p class="ai-a"><strong>Your Business Name</strong> is a well-reviewed local option. They list mini-split cleaning, the towns they serve and their prices on their site&hellip;</p>
      </div>
      <div class="card-x card-text">
        <p class="card-top"><span class="dot" aria-hidden="true"></span> New lead, 8:02 PM ${EXAMPLE}</p>
        <p class="bubble">Hi Sam, this is Your Business Name. We got your request for a furnace tune-up. The owner will text you to confirm a time.</p>
      </div>
    </div>
  </div>
</section>

<section class="band" id="leads">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">What we do</p>
      <h2>Four things that decide who gets the call</h2>
      <p>When someone needs a plumber or a heating tech, they search, read reviews and call the first business that looks right and answers. We work on all four for you.</p>
    </div>
    <ol class="pillars">
      <li>
        <h3><a href="google-maps/">Show up on Google Maps</a></h3>
        <p>Most local jobs start on the map. We keep your Google Business Profile complete and current: services, towns, hours, photos and posts.</p>
      </li>
      <li>
        <h3><a href="ai-search/">Show up in AI answers</a></h3>
        <p>People now ask ChatGPT and Google AI who to call. We make your business easy for these tools to find, read and trust.</p>
      </li>
      <li>
        <h3><a href="google-reviews/">Get more 5-star reviews</a></h3>
        <p>Happy customers forget to post. We make asking easy, right after the job, with one tap to your review page. Never bought, never traded.</p>
      </li>
      <li>
        <h3><a href="speed-to-lead/">Reply to every lead fast</a></h3>
        <p>In Tier 2 you get a text on every new website lead, and the lead gets an instant text from your own business number. ${LAUNCH}</p>
      </li>
    </ol>
  </div>
</section>

${proofBlock(rel)}

<section class="band" id="done-for-you">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">How it works</p>
      <h2>Done for you, in three steps</h2>
    </div>
    <ol class="steps">
      <li><h3>Free Google check</h3><p>A 15-minute call. We look at how you show up on Maps, in AI answers and in reviews, next to the shops near you.</p></li>
      <li><h3>We build and set up</h3><p>Your website, your Google Business Profile, your review link and your lead alerts. You answer a short form and we handle the rest.</p></li>
      <li><h3>We run it every month</h3><p>We keep your site and profile up to date, fix what breaks and tell you what changed. You keep running jobs.</p></li>
    </ol>
  </div>
</section>

<section class="band band-paper" id="pricing">
  <div class="wrap">
    <div class="section-head">
      <p class="kicker">Pricing</p>
      <h2>Three plans. Start small, add more later.</h2>
      <p>Every plan includes your website and hosting. <a href="pricing/">Compare the plans in detail</a>.</p>
    </div>
    ${tierCards(rel)}
  </div>
</section>

<section class="band" id="reviews">
  <div class="wrap review-grid">
    <div>
      <p class="kicker">The honest review playbook</p>
      <h2>How to get more 5-star reviews without breaking Google&rsquo;s rules</h2>
      <p>Most happy customers will leave a review if you ask at the right moment and make it one tap. Here is the playbook we set up for you.</p>
      <p><a class="link-arrow" href="google-reviews/">Read the full review playbook</a></p>
    </div>
    <ol class="playbook">
      <li><strong>Ask at the end of the job,</strong> when they can see the clean unit or the fixed leak.</li>
      <li><strong>Send one tap to your review page</strong> the same day, by text from your own number.</li>
      <li><strong>Ask every customer,</strong> not only the ones you think are happy. Google does not allow picking.</li>
      <li><strong>Never pay, discount or trade</strong> for a review. Ask for it on its own.</li>
      <li><strong>Reply to every review,</strong> good or bad, in a few days.</li>
    </ol>
  </div>
</section>

<section class="band band-ink" id="between-jobs">
  <div class="wrap split">
    <div>
      <p class="kicker">Tier 3: Bring Back</p>
      <h2>Your past customers are your easiest next jobs</h2>
    </div>
    <div>
      <p>Once you are found and reviewed, the next step is the people who already paid you. Tier 3 shows a Due list of who is due for service, loads in your past customers, and sends win-back messages written with AI help. Every message is reviewed by us before it goes out. The Due list is live today. The import and win-back messages are included at launch.</p>
      <p><a class="link-arrow light" href="past-customers/">How Bring Back works</a></p>
    </div>
  </div>
</section>

<section class="band" id="faq">
  <div class="wrap narrow">
    <div class="section-head">
      <p class="kicker">FAQ</p>
      <h2>Straight answers</h2>
    </div>
    ${faqHtml(HOME_FAQ)}
  </div>
</section>

${ctaBand(rel)}
<span id="book" class="anchor-alias"></span>`
};

/* ---------- Google Maps ---------- */
const MAPS_FAQ = [
  {
    q: "What is a Google Business Profile?",
    a: "It is your free listing on Google Search and Google Maps. It shows your name, phone, hours, reviews, photos and the services you offer. For a local trade, it is often the first thing a customer sees."
  },
  {
    q: "How do I show up higher on Google Maps?",
    a: "Google says local results depend on three things: relevance (does your profile match the search), distance (how close you are) and prominence (how well known you are, including reviews). You cannot change distance. You can make your profile complete and correct, keep it fresh, and earn steady reviews."
  },
  {
    q: "I am a service-area business with no shop. Can I still show up?",
    a: "Yes. You can hide your home address and list the towns you serve instead. We set that up so your address stays private."
  },
  {
    q: "Which plan includes Google Business Profile upkeep?",
    a: "Tier 2 ($149 a month) and Tier 3 ($497 a month)."
  }
];

const maps = {
  file: "google-maps/index.html",
  path: "google-maps/",
  crumb: "Google Maps",
  title: "Google Business Profile Help for Contractors | Service Momentum",
  ogTitle: "Get found on Google Maps",
  description:
    "We set up and keep up your Google Business Profile so you show up on Google Maps for the jobs you want, in the towns you serve.",
  faq: MAPS_FAQ,
  schema: () => [
    serviceSchema(
      "Google Business Profile management",
      "google-maps/",
      "Set up and monthly upkeep of a home-service business's Google Business Profile so it shows up on Google Maps.",
      "Local SEO"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Get found on Google Maps", "Show up on Google Maps when people search for your trade", "We set up your Google Business Profile the right way, then keep it full, fresh and correct every month.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("To show up on Google Maps, your Google Business Profile needs to match what people search for, be complete and correct, and earn steady reviews. Distance also counts, and nobody can change that. We handle the parts you can control.")}
    <h2>What we do on your Google Business Profile</h2>
    <ul class="checks">
      <li><strong>The right categories.</strong> Your main category and extra ones that match the work you want more of.</li>
      <li><strong>Every service listed.</strong> Each job you do, in plain words a customer would type.</li>
      <li><strong>Your service area.</strong> The towns you really cover, with your home address hidden if you have no shop.</li>
      <li><strong>Hours, phone and website</strong> that match your site exactly, so Google trusts the details.</li>
      <li><strong>Real job photos,</strong> added over time. No stock photos.</li>
      <li><strong>Posts and updates</strong> so your profile does not go stale.</li>
      <li><strong>Questions answered</strong> on your profile, in your words.</li>
      <li><strong>A review link</strong> you can send in one tap. See the <a href="${rel}google-reviews/">review playbook</a>.</li>
    </ul>
    <h2>Why your website matters for the map</h2>
    <p>Google checks your profile against your website. We build your site with a page for each main service and the towns you serve, with the same name, phone and hours as your profile. That match helps Google, and it helps <a href="${rel}ai-search/">AI tools</a> too.</p>
    <h2>What we will not do</h2>
    <p>No fake addresses, no keyword-stuffed business names and no bought reviews. Those can get a profile suspended. We keep you inside Google&rsquo;s rules.</p>
    <p class="included">Included in <a href="${rel}pricing/">Tier 2 and Tier 3</a>.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Google Maps questions</h2>
    ${faqHtml(MAPS_FAQ)}
  </div>
</section>
${related(rel, "google-maps/")}
${ctaBand(rel)}`
};

/* ---------- AI answers ---------- */
const AI_FAQ = [
  {
    q: "What is AEO (answer engine optimization)?",
    a: "AEO means making your business easy for AI tools like ChatGPT, Google AI Overviews, Gemini and Perplexity to find, understand and recommend. It overlaps a lot with good local SEO: clear pages, correct details everywhere and real reviews."
  },
  {
    q: "Can you get my business recommended by ChatGPT?",
    a: "Nobody can promise that, and you should be careful of anyone who does. AI tools decide for themselves. What we can do is make sure that when they look, they find clear, correct and trusted information about your business."
  },
  {
    q: "Where do AI tools get information about local businesses?",
    a: "From many places: your website, your Google Business Profile, reviews, maps and directory listings, and other sites that mention you. That is why matching details across all of them matters."
  },
  {
    q: "Which plan helps with AI answers?",
    a: "Every plan. Tier 1 builds your website so AI tools can read it. Tier 2 adds Google Business Profile upkeep and review requests, which feed the same signals."
  }
];

const ai = {
  file: "ai-search/index.html",
  path: "ai-search/",
  crumb: "AI answers",
  title: "Show Up in ChatGPT and Google AI Answers | Service Momentum",
  ogTitle: "Show up in AI answers",
  description:
    "Customers now ask ChatGPT and Google AI who to call. We make your home-service business easy for AI tools to find, read and trust. Honest AEO, no false promises.",
  faq: AI_FAQ,
  schema: () => [
    serviceSchema(
      "Answer engine optimization for home-service businesses",
      "ai-search/",
      "Making a home-service business easy for ChatGPT, Google AI Overviews and other AI tools to find, read and trust.",
      "Answer engine optimization"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Show up in AI answers", "Be the business AI tools can find, read and trust", "People now ask ChatGPT and Google AI who to call. We make sure the answer has the right facts about you.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("AI tools recommend businesses they can find, understand and trust. You help them by having a clear website that answers real questions, the same name, phone and hours everywhere, a complete Google Business Profile, and steady real reviews. Nobody can promise a spot in an AI answer.")}
    <h2>What we set up</h2>
    <ol class="numbered">
      <li><strong>Pages that answer real questions.</strong> A page for each main service and the towns you serve, written answer-first in plain words, like &ldquo;How often should a mini-split be cleaned?&rdquo;</li>
      <li><strong>Structured data (schema).</strong> Hidden labels on your site that tell machines your business type, services, service area, hours and FAQs.</li>
      <li><strong>Matching details everywhere.</strong> Your name, phone, website and hours the same on your site, your Google profile and the main directories.</li>
      <li><strong>A complete Google Business Profile.</strong> Google&rsquo;s own AI leans on it. See <a href="${rel}google-maps/">Google Maps</a>.</li>
      <li><strong>Steady, real reviews.</strong> Fresh reviews that mention the job and the town. See the <a href="${rel}google-reviews/">review playbook</a>.</li>
      <li><strong>An llms.txt file.</strong> A short plain-text summary of your business for AI tools that look for one.</li>
      <li><strong>A fast site.</strong> Pages that load quickly on a phone and are easy for any crawler to read.</li>
    </ol>
    <h2>What an AI-ready page looks like</h2>
    <div class="example-box">
      <p class="card-top">${EXAMPLE}</p>
      <p class="ex-q">How much does mini-split cleaning cost in your town?</p>
      <p class="ex-a">A deep cleaning is $X for the first unit and $Y for each extra unit. Wall, floor and ceiling units are the same price. We serve Town A, Town B and Town C.</p>
      <p class="fine">The question is the heading, and the first sentence is the answer. That is what AI tools quote.</p>
    </div>
    <h2>What we will not do</h2>
    <p>No fake reviews, no spam pages for towns you do not serve and no promise of a ranking. Those tricks fail, and they can hurt your Google profile.</p>
    <p class="included">The website side is in every plan. Google profile and reviews are in <a href="${rel}pricing/">Tier 2 and up</a>.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>AI answer questions</h2>
    ${faqHtml(AI_FAQ)}
  </div>
</section>
${related(rel, "ai-search/")}
${ctaBand(rel, "Find out what AI says about you", "On the free Google check we ask the AI tools about your trade and town, live, and show you what comes back.")}`
};

/* ---------- Reviews ---------- */
const REVIEW_FAQ = [
  {
    q: "How do I get more Google reviews for my business?",
    a: "Ask every customer at the end of the job, then send a one-tap link to your Google review page the same day by text. Most people mean to leave a review and forget. A quick ask and an easy link fix that."
  },
  {
    q: "How do I find my Google review link?",
    a: "Sign in to the Google account that manages your business, search your business name on Google, and open your profile. Tap the option to ask for reviews (some accounts say &ldquo;Get more reviews&rdquo;) and copy the link. We set this up for you in Tier 2."
  },
  {
    q: "Can I offer a discount for a review?",
    a: "No. Google does not allow paying for reviews or giving a discount or gift in return. It can get reviews removed or your profile limited. Ask for the review on its own."
  },
  {
    q: "Can I only ask the customers I know are happy?",
    a: "No. Picking only happy customers is called review gating and Google does not allow it. Ask everyone. If the work is good, most reviews will be good."
  },
  {
    q: "Should I reply to bad reviews?",
    a: "Yes, calmly and briefly. Thank them, say what you did or will do, and offer to talk offline. Future customers read your reply more than the complaint."
  },
  {
    q: "Which plan sends review requests?",
    a: "Tier 2 and Tier 3. After each job, your customer gets a text from your own business number with a one-tap link to your review page. This is included at launch."
  }
];

const reviews = {
  file: "google-reviews/index.html",
  path: "google-reviews/",
  crumb: "Google reviews",
  title: "How to Get More 5-Star Google Reviews | Service Momentum",
  ogTitle: "The honest playbook for more 5-star Google reviews",
  description:
    "The honest way to get more 5-star Google reviews: ask after the job, send one tap to your review page, ask everyone, never trade for a discount, reply to all.",
  faq: REVIEW_FAQ,
  schema: () => [
    serviceSchema(
      "Google review requests for home-service businesses",
      "google-reviews/",
      "Review requests sent after each job with a one-tap link to the business's Google review page, following Google's review rules.",
      "Online reputation management"
    ),
    {
      "@type": "HowTo",
      name: "How to get more 5-star Google reviews for a home-service business",
      step: [
        "Ask in person at the end of the job.",
        "Send a one-tap link to your Google review page the same day.",
        "Ask every customer, not only the happy ones.",
        "Never pay, discount or trade for a review.",
        "Reply to every review within a few days.",
        "Keep asking every week, not in bursts."
      ].map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t }))
    }
  ],
  body: (rel, { faqHtml }) => `
${pageHead("The honest review playbook", "How to get more 5-star Google reviews", "Most happy customers will leave a review. They just need to be asked at the right time, with a link that takes one tap.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("Ask every customer at the end of the job, send a one-tap link to your Google review page the same day, never offer anything in return, and reply to every review. Do it after every job, not in bursts.")}
    <h2>The playbook, step by step</h2>
    <ol class="numbered big-steps">
      <li><strong>Ask in person at the end of the job.</strong> Right when they see the clean unit or the fixed leak. Keep it simple: &ldquo;If you were happy with the work, a Google review really helps a local business like mine.&rdquo;</li>
      <li><strong>Send the link the same day.</strong> A short text from your business number with a link straight to your review box. The longer you wait, the less likely they are to do it.</li>
      <li><strong>Make it one tap.</strong> Link right to the review page, not to your website or a search. Every extra step loses people.</li>
      <li><strong>Ask everyone.</strong> Do not filter out customers who might be unhappy. Google calls that review gating and does not allow it.</li>
      <li><strong>Never trade for a review.</strong> No discounts, gift cards or entries in a drawing. Ask for the review on its own.</li>
      <li><strong>Reply to every review.</strong> Thank them by name and mention the job. For a bad one, stay calm, be brief and offer to make it right.</li>
      <li><strong>Keep a steady pace.</strong> A few reviews every week looks real and keeps your profile fresh. Fifty in one week and none after looks odd.</li>
    </ol>
    <h2>The review request text</h2>
    <div class="example-box">
      <p class="card-top">${EXAMPLE}</p>
      <p class="bubble">Hi Pat, thanks for having us out today. If you were happy with the work, would you leave us a quick Google review? It takes a minute: [your review link]. Thank you! Your Business Name</p>
      <p class="fine">Sent from your own business number, after the job. Never AI-written, never with a discount attached.</p>
    </div>
    <h2>What we do for you</h2>
    <ul class="checks">
      <li>Find and set up your one-tap Google review link.</li>
      <li>Add a review link to your website.</li>
      <li>Send a review request text after each job from your own number. ${LAUNCH}</li>
      <li>Keep your Google Business Profile up to date.</li>
    </ul>
    <p class="included">Review requests are in <a href="${rel}pricing/">Tier 2 and Tier 3</a>.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Review questions</h2>
    ${faqHtml(REVIEW_FAQ)}
  </div>
</section>
${related(rel, "google-reviews/")}
${ctaBand(rel, "See your reviews next to the shops near you", "On the free Google check we compare your reviews with your nearest rivals and show you where to start.")}`
};

/* ---------- Speed to lead ---------- */
const SPEED_FAQ = [
  {
    q: "What is speed to lead?",
    a: "It is how fast a new lead hears back from you after they call, text or fill in your form. People often reach out to more than one business, so the first one that answers has a better shot at the job."
  },
  {
    q: "Is the instant text sent from my number?",
    a: "Yes. In Tier 2 the instant text comes from your own business number, in your business name. Before any texts go out, your number has to be registered with the phone carriers, which usually takes a week or two. This is included at launch."
  },
  {
    q: "Will customers know it is automatic?",
    a: "The first text is short and honest: it says you got the request and that the owner will confirm a time. It does not pretend to book the job or make up details."
  },
  {
    q: "What if the customer texts back?",
    a: "Their reply goes straight to your phone, word for word. No AI reads it or answers for you. This is included at launch."
  }
];

const speed = {
  file: "speed-to-lead/index.html",
  path: "speed-to-lead/",
  crumb: "Fast replies",
  title: "Speed to Lead: Reply to Every Lead Fast | Service Momentum",
  ogTitle: "Reply to every lead fast",
  description:
    "In Tier 2, every new website lead gets a fast reply: you get a text on your phone and the lead gets an instant text from your own business number.",
  faq: SPEED_FAQ,
  schema: () => [
    serviceSchema(
      "Lead alerts and instant lead replies",
      "speed-to-lead/",
      "Owner text alerts for every new website lead, plus an instant text to the lead from the business's own number.",
      "Lead response"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Reply to every lead fast", "Be the first business that answers", "You are on a roof or under a sink. The lead is on your website. Here is how they still hear back fast.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("The first business to answer a new lead has the best shot at the job. In Tier 2 you get a text the moment a lead comes in, and the lead gets an instant text from your own business number saying you will confirm a time. Both are included at launch.")}
    <h2>How it works</h2>
    <ol class="numbered big-steps">
      <li><strong>A lead fills in your website form.</strong> Name, phone, the job and a good time.</li>
      <li><strong>You get a text on your phone.</strong> Who it is, what they need and how to reach them. ${LAUNCH}</li>
      <li><strong>The lead gets a text from your number.</strong> It says you got the request and the owner will confirm a time. ${LAUNCH}</li>
      <li><strong>Replies come straight to you.</strong> Word for word, no AI in the middle. ${LAUNCH}</li>
    </ol>
    <div class="example-box">
      <p class="card-top">${EXAMPLE}</p>
      <p class="bubble bubble-in">New lead: Sam, furnace tune-up, prefers Tuesday morning. Tap to call.</p>
      <p class="bubble">Hi Sam, this is Your Business Name. We got your request for a furnace tune-up. The owner will text you to confirm a time.</p>
      <p class="fine">Top: the alert you get. Bottom: the text the lead gets from your number.</p>
    </div>
    <h2>Why your own number</h2>
    <p>Customers trust a text from the business they asked, and they can save it. Every client gets their own number, registered with the phone carriers before any text goes out. That registration usually takes a week or two, so we start it on day one.</p>
    <p class="included">Lead alerts and instant replies are in <a href="${rel}pricing/">Tier 2 and Tier 3</a>.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Fast reply questions</h2>
    ${faqHtml(SPEED_FAQ)}
  </div>
</section>
${related(rel, "speed-to-lead/")}
${ctaBand(rel)}`
};

/* ---------- Websites ---------- */
const WEB_FAQ = [
  {
    q: "What does a home-service website need?",
    a: "A clear headline with your trade and towns, your phone number one tap away, a short quote form, a page for each main service, real photos, your reviews and answers to common questions. It must load fast on a phone."
  },
  {
    q: "Do I own my domain?",
    a: "Yes. You own your domain. Hosting is included in your plan."
  },
  {
    q: "Can you make changes after launch?",
    a: "Yes. Upkeep, fixes and small edits are included in every plan."
  },
  {
    q: "How much is a website?",
    a: "Tier 1 is $49 a month with hosting and upkeep included. One-time setup, quoted on your free call."
  }
];

const websites = {
  file: "websites/index.html",
  path: "websites/",
  crumb: "Websites",
  title: "Websites for HVAC and Plumbing Pros | Service Momentum",
  ogTitle: "A website built to get calls",
  description:
    "Fast, phone-first websites for home-service businesses, built to get calls and be read by Google and AI. Hosting and upkeep included from $49 a month.",
  faq: WEB_FAQ,
  schema: () => [
    serviceSchema(
      "Websites for home-service businesses",
      "websites/",
      "Fast, phone-first websites with hosting and upkeep included, built for local search and AI answers.",
      "Web design"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Tier 1: Website", "A website built to get calls", "Fast on phones, easy to read and built so Google and AI tools understand what you do and where. Hosting and upkeep included.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("A good home-service website loads fast on a phone, says your trade and towns in the first line, puts your phone number one tap away, and has a short quote form. We build it, host it and keep it running for $49 a month after setup.")}
    <h2>What every site gets</h2>
    <ul class="checks">
      <li><strong>Phone-first design</strong> with call and quote buttons always in reach.</li>
      <li><strong>A short quote form</strong> that sends you every request.</li>
      <li><strong>A page for each main service</strong> and the towns you serve.</li>
      <li><strong>Built for search and AI.</strong> Titles, structured data, an FAQ, a sitemap and an llms.txt file.</li>
      <li><strong>Fast.</strong> No heavy themes or page builders.</li>
      <li><strong>Hosting, security and upkeep included.</strong> No surprise hosting bills.</li>
      <li><strong>You own your domain.</strong></li>
    </ul>
    <p>Want to see one live? <a href="${SITE.proofUrl}" rel="noopener" target="_blank">Gavin&rsquo;s Mini Split Cleaning</a> runs on a site we built.</p>
    <p class="included">Tier 1 is <a href="${rel}pricing/">$49 a month</a>. One-time setup, quoted on your free call.</p>
  </div>
</section>
${proofBlock(rel)}
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Website questions</h2>
    ${faqHtml(WEB_FAQ)}
  </div>
</section>
${related(rel, "websites/")}
${ctaBand(rel)}`
};

/* ---------- Past customers (Tier 3) ---------- */
const PAST_FAQ = [
  {
    q: "What is the Due list?",
    a: "A simple list of past customers who are due for service now, like a yearly cleaning or a tune-up, based on when you last did the work. It is part of Tier 3 and it is live today."
  },
  {
    q: "Does AI text my customers on its own?",
    a: "No. AI helps write the win-back messages, and every message is reviewed by us before it goes out. Anyone who opts out is never texted again."
  },
  {
    q: "What do you need from me?",
    a: "A list of past customers from your job software or spreadsheet: names, contact details, the work done and the date. We load it in for you."
  }
];

const past = {
  file: "past-customers/index.html",
  path: "past-customers/",
  crumb: "Past customers",
  title: "Bring Back Past Customers | Service Momentum",
  ogTitle: "Bring back past customers",
  description:
    "Tier 3 loads your past customers, shows who is due for service, and sends win-back messages written with AI help. Every message is reviewed by us first.",
  faq: PAST_FAQ,
  schema: () => [
    serviceSchema(
      "Past-customer win-back for home-service businesses",
      "past-customers/",
      "Past-customer import, a Due list of customers due for service, and win-back messages written with AI help and reviewed by a person before sending.",
      "Customer reactivation"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Tier 3: Bring Back", "Your past customers are your easiest next jobs", "They already know you and already paid you once. Tier 3 shows you who is due and helps you reach them.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("Tier 3 loads your past customers, shows a Due list of who needs service now, and sends win-back messages written with AI help. Every message is reviewed by us before it goes out. It is the top plan, $497 a month. The Due list is live today; the import and win-back messages are included at launch.")}
    <h2>What Tier 3 adds</h2>
    <ul class="checks">
      <li><strong>Your past customers loaded in</strong> from your job software or a spreadsheet. ${LAUNCH}</li>
      <li><strong>A Due list</strong> of who is due for service and when. Live today.</li>
      <li><strong>Win-back messages written with AI help,</strong> every message reviewed by us. ${LAUNCH}</li>
      <li><strong>Opt-outs honored every time.</strong> Anyone who says stop is never texted again.</li>
    </ul>
    <div class="example-box">
      <p class="card-top">${EXAMPLE} Due list</p>
      <table class="due">
        <thead><tr><th scope="col">Customer</th><th scope="col">Last service</th><th scope="col">Due</th></tr></thead>
        <tbody>
          <tr><td>Customer A</td><td>Yearly cleaning</td><td>Now</td></tr>
          <tr><td>Customer B</td><td>Furnace tune-up</td><td>Next month</td></tr>
          <tr><td>Customer C</td><td>Water heater flush</td><td>In 2 months</td></tr>
        </tbody>
      </table>
      <p class="fine">Made-up names. We never show a client&rsquo;s customer data.</p>
    </div>
    <p class="included">Tier 3 is <a href="${rel}pricing/">$497 a month</a> and includes everything in Tier 2.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Bring Back questions</h2>
    ${faqHtml(PAST_FAQ)}
  </div>
</section>
${related(rel, "past-customers/")}
${ctaBand(rel)}`
};

/* ---------- Pricing ---------- */
const PRICE_FAQ = [
  {
    q: "How much does Service Momentum cost?",
    a: "Tier 1 is $49 a month, Tier 2 is $149 a month and Tier 3 is $497 a month. One-time setup, quoted on your free call. It depends on the tier and what we build."
  },
  {
    q: "Is hosting extra?",
    a: "No. Hosting is included in every plan. You own your domain."
  },
  {
    q: "What does “Included at launch” mean?",
    a: "It is part of the plan and we are finishing it now. We switch it on for your business once it is ready and, for texts, once your own number is approved by the phone carriers. On the call we tell you exactly what is on today."
  },
  {
    q: "Can I start with Tier 1 and add more later?",
    a: "Yes. Many owners start with the website and add Tier 2 when they are ready."
  }
];

const pricing = {
  file: "pricing/index.html",
  path: "pricing/",
  crumb: "Pricing",
  title: "Pricing: $49, $149 or $497 a Month | Service Momentum",
  ogTitle: "Service Momentum pricing",
  description:
    "Simple monthly plans for home-service businesses: Website $49, Get Found $149, Bring Back $497 a month. Hosting included. Setup quoted on a free call.",
  faq: PRICE_FAQ,
  schema: () => [orgSchema()],
  body: (rel, { faqHtml }) => `
<section class="page-head">
  <div class="wrap narrow center">
    <p class="kicker">Pricing</p>
    <h1>Simple monthly plans</h1>
    <p class="lead">Every plan includes your website and hosting. Start with what you need and add more later.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap">
    ${tierCards(rel, "h2")}
  </div>
</section>
<section class="band">
  <div class="wrap narrow">
    <h2>Pricing questions</h2>
    ${faqHtml(PRICE_FAQ)}
  </div>
</section>
${ctaBand(rel, "Not sure which plan fits?", "Book the free Google check. We will show you where you stand and which plan makes sense, if any.")}`
};

/* ---------- Contact / book ---------- */
const contact = {
  file: "contact.html",
  path: "contact.html",
  crumb: "Book a free call",
  title: "Book a Free Call or Google Check | Service Momentum",
  ogTitle: "Book a free call with Service Momentum",
  description:
    "Book a free 15-minute call. We show you how your home-service business looks on Google Maps, in AI answers and in reviews, next to the shops near you.",
  form: true,
  bodyClass: "page-contact",
  schema: () => [
    {
      "@type": "ContactPage",
      name: "Book a free call",
      url: SITE.url + "/contact.html",
      about: { "@id": ORG_ID }
    }
  ],
  body: () => `
<section class="page-head page-head-tight">
  <div class="wrap narrow">
    <p class="kicker">Free, 15 minutes</p>
    <h1>Book a free call</h1>
    <p class="lead">Tell us a little about your business and we will reach out to set a time. On the call we pull up how you look on Google Maps, in AI answers and in reviews, next to the shops near you.</p>
  </div>
</section>
<section class="band band-form">
  <div class="wrap form-grid">
    <form id="lead-form" class="lead-form" novalidate>
      <noscript><p class="form-status err">This form needs JavaScript. Email <a href="mailto:${SITE.email}">${SITE.email}</a> and we will set up your call.</p></noscript>
      <fieldset class="want">
        <legend>What would you like?</legend>
        <label><input type="radio" name="want" value="google-check" checked /> <span><strong>Free Google check</strong> See how you look on Maps, AI answers and reviews</span></label>
        <label><input type="radio" name="want" value="call" /> <span><strong>Book a call</strong> Talk through the plans</span></label>
        <label><input type="radio" name="want" value="tier1" /> <span><strong>Start Tier 1</strong> Website, $49 a month</span></label>
      </fieldset>
      <div class="field-row">
        <label class="field">Your name<input name="name" autocomplete="name" required maxlength="80" /></label>
        <label class="field">Business name<input name="business_name" autocomplete="organization" required maxlength="120" /></label>
      </div>
      <div class="field-row">
        <label class="field">Phone<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="25" /></label>
        <label class="field">Email<input name="email" type="email" autocomplete="email" required maxlength="120" /></label>
      </div>
      <div class="field-row">
        <label class="field">Your trade
          <select name="trade" required>
            <option value="">Choose one</option>
            <option>HVAC or mini-split</option>
            <option>Plumbing</option>
            <option>Water heater or boiler</option>
            <option>Electrical</option>
            <option>Chimney</option>
            <option>Septic</option>
            <option>Tree or crane</option>
            <option>Other home service</option>
          </select>
        </label>
        <label class="field">Town or city<input name="city" autocomplete="address-level2" required maxlength="80" /></label>
      </div>
      <label class="field">Best time to call <span class="opt">(optional)</span><input name="best_time" maxlength="80" placeholder="Weekday mornings" /></label>
      <input type="hidden" name="plan" id="plan-field" value="" />
      <input type="hidden" name="source" id="referral-source" value="direct" />
      <div class="trap" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off" /></label></div>
      <div class="consents">
        <!-- SMS opt-in: the wording below is quoted word for word on
             sms-consent.html for the A2P registration. Do not change it
             without updating the registration and that page together. -->
        <label class="consent">
          <input type="checkbox" name="sms_consent" value="yes" />
          <span>I agree to receive text messages from Service Momentum (T&amp;R Growth LLC) about my inquiry at the phone number I provided. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any purchase. See our <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a> and <a href="terms.html#sms-terms" target="_blank" rel="noopener">Terms of Service</a>.</span>
        </label>
        <label class="consent">
          <input type="checkbox" name="contact_consent" value="yes" required />
          <span>I agree that Service Momentum may contact me about this request using the details I provided. Consent is not a condition of any purchase.</span>
        </label>
      </div>
      <p class="form-error" id="form-error" role="alert"></p>
      <button class="btn btn-big btn-block" type="submit" id="lead-submit">Send my request</button>
      <p class="form-status" id="form-status" role="status" hidden></p>
    </form>
    <div class="form-success" id="lead-success" hidden tabindex="-1">
      <h2 id="lead-success-title">Got it. Thank you.</h2>
      <p>We will reach out soon to set a time. If you want to add anything, email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    </div>
    <aside class="form-side">
      <h2 class="h-small">What happens next</h2>
      <ol class="numbered">
        <li>We get your request and reach out to set a time.</li>
        <li>Before the call, we look you up on Google Maps, in AI answers and in reviews.</li>
        <li>On the call, we show you what we found and a short list of fixes.</li>
      </ol>
      <p>Prefer email? <a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <p class="fine">We only text you if you tick the text box. No spam, no list selling.</p>
    </aside>
  </div>
</section>`
};

export const PAGES = [home, maps, ai, reviews, speed, websites, past, pricing, contact];
