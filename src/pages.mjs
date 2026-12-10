/**
 * Every word on the marketing pages lives here. scripts/build.mjs turns it
 * into HTML. Rules (from docs/OPERATOR.md and Ryan, Dec 7 2026):
 * - Claim only what is live today. Anything not live yet is tagged with
 *   LAUNCH, plain text "(at launch)", no pill.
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

const LAUNCH = `<span class="at-launch">(at launch)</span>`;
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
    name: "Found",
    short: "Found",
    price: 49,
    blurb: "Your website, your Google profile set up right, an email the moment a new lead comes in (at launch), and your own review link. No texts on Found.",
    items: [
      "A fast, phone-first website, with hosting and small edits included",
      "Your Google Business Profile set up right",
      `An email the moment a new lead comes in ${LAUNCH}`,
      "Your own review link, plus a ready-to-send review request"
    ],
    cta: "start"
  },
  {
    id: "tier2",
    name: "Growth",
    short: "Growth",
    price: 149,
    pick: true,
    blurb: "Everything in Found, plus a text to your phone the moment a new lead comes in, and we ask every customer for a review after the job (both at launch).",
    items: [
      "Everything in Found",
      `A text to your phone the moment a new lead comes in ${LAUNCH}`,
      `We ask every customer for a review after the job ${LAUNCH}`
    ],
    cta: "call"
  },
  {
    id: "tier3",
    name: "Money List",
    short: "Money List",
    price: 497,
    blurb: "Everything in Growth, plus we organize your customer book and text you, the owner, each week who is due for service again, with their name, number and last job (both at launch).",
    items: [
      "Everything in Growth",
      `We organize your customer book: notebook, spreadsheet, phone or old invoices ${LAUNCH}`,
      `A text to you each week with who is due again: name, number and last job ${LAUNCH}`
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
<p class="tier-note"><strong>Setup is quoted on your call.</strong> It depends on what we build for you.</p>
<p class="tier-note">There is no app, dashboard or login. Everything happens by text with you, the owner. On Found, new leads come by email.</p>
<p class="tier-note">Anything marked (at launch) is part of the plan and we are finishing it now. We switch it on for your business once it is ready and, for texts, once the phone carriers approve our texting number. On the call we tell you exactly what is on today.</p>`;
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
  return `<section class="band proof band-ink" id="proof">
  <div class="wrap proof-grid">
    <div class="proof-copy">
      <h2>See it running for a real shop</h2>
      <p>Gavin&rsquo;s Mini Split Cleaning in Maine runs on a website and system we built and run. It is the same setup we build for you.</p>
      <p><a class="link-arrow light" href="${SITE.proofUrl}" rel="noopener" target="_blank">Visit the live site</a></p>
    </div>
    <div class="proof-shots">
      <a href="${SITE.proofUrl}" rel="noopener" target="_blank" class="shot shot-desk" aria-label="A live client website, opens in a new tab">
        <span class="shot-bar" aria-hidden="true"><i></i><i></i><i></i><span>gavinsminisplitcleaning.com</span></span>
        <img src="${rel}assets/proof/gavin-desktop.webp" srcset="${rel}assets/proof/gavin-desktop-632.webp 632w, ${rel}assets/proof/gavin-desktop.webp 1200w" sizes="(max-width: 760px) 92vw, 560px" width="1200" height="760" loading="lazy" decoding="async" alt="Screenshot of a live client website on a computer: the headline reads Professional mini-split cleaning in York County, Maine and the NH Seacoast, with prices, a Request a Cleaning button and a photo of a unit being cleaned." />
      </a>
    </div>
  </div>
</section>`;
}

function pageHead(kicker, h1, lead, rel, extra = "") {
  return `<section class="page-head">
  <div class="wrap narrow">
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
    ["google-maps/", "Get found on Google Maps", "Get your Google Business Profile set up right."],
    ["ai-search/", "Show up in AI answers", "Make your business easy for ChatGPT and Google AI to find and trust."],
    ["google-reviews/", "Get more 5-star reviews", "Ask every happy customer, the honest way."],
    ["speed-to-lead/", "Reply to every lead fast", "Know the moment a new lead comes in."],
    ["websites/", "A website built to get calls", "Fast on phones, easy to read, yours to keep."],
    ["past-customers/", "Bring back past customers", "A weekly text of who is due for service again. Money List."]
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
    a: "Plans are $49, $149 or $497 a month. Found ($49) is your website, your Google profile set up right, an email the moment a new lead comes in (at launch), and your own review link with a ready-to-send review request. Growth ($149) adds a text to your phone for every new lead, and we ask every customer for a review after the job (both at launch). Money List ($497) adds your customer book organized and a weekly text of who is due for service again (both at launch). Setup is quoted on your call. See the <a href=\"pricing/\">pricing page</a>."
  },
  {
    q: "Do you guarantee rankings, leads or reviews?",
    a: "No. Nobody can honestly promise a spot on Google Maps or in an AI answer, and we never will. What we do is fix and keep up the things Google and AI tools look at, and make it easy for happy customers to leave a review."
  },
  {
    q: "Do you contact my customers?",
    a: "Only to ask for a review. On Growth and Money List, we ask every customer for a review after the job (at launch). Everything else comes to you, the owner, and you reach out to your customers yourself."
  },
  {
    q: "Do I own my website and domain?",
    a: "You own your domain. Hosting is included in every plan, so there is no separate hosting bill."
  },
  {
    q: "Do I have to switch from Jobber, Housecall Pro or QuickBooks?",
    a: "No. We are not a CRM and we do not replace your job software or your books. You keep what you use today. On Money List, we organize your customer book from whatever you have today: a notebook, a spreadsheet, your phone or old invoices."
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
  bodyClass: "page-home",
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
      <h1>Get found, get booked, and know who&rsquo;s&nbsp;due.</h1>
      <p class="lead">One done-for-you system for home-service shops running 1 to 5 trucks. We get you showing up on Google Maps and in AI answers, help you win more 5-star reviews, and tell you who to call next.</p>
      <div class="btn-row">
        <a class="btn btn-big" href="contact.html?want=google-check">Get your free Google check</a>
        <a class="btn btn-big btn-ghost-light" href="contact.html?want=call">Book a free call</a>
      </div>
      <p class="hero-note">15 minutes. We show you how you look next to the shops near you. No pressure.</p>
    </div>
    <div class="hero-art">
      <p class="art-label">${EXAMPLE} The Growth plan on your phone</p>
      <div class="phone" role="img" aria-label="Example of the Growth plan on an owner's phone, with made-up businesses: a text about a new lead, and a Google Maps search for heating repair near me with Your Business Name listed first.">
        <div class="phone-screen" aria-hidden="true">
          <div class="notif">
            <span class="notif-app">SM</span>
            <span class="notif-body"><span class="notif-top">Text &middot; now</span>New lead: Sam, furnace tune-up, prefers Tuesday morning. Tap to call.</span>
          </div>
          <div class="maps-search"><span class="pin"></span>heating repair near me</div>
          <div class="maps-map"></div>
          <ol class="maps-list">
            <li class="you"><strong>Your Business Name</strong><span class="stars">★★★★★</span><span class="muted">Open now &middot; Heating contractor</span><span class="chip">Call</span></li>
            <li><strong>Other Heating Co.</strong><span class="stars dim">★★★★☆</span><span class="muted">Closes 5 PM</span></li>
            <li><strong>Another HVAC Shop</strong><span class="stars dim">★★★☆☆</span><span class="muted">Hours not listed</span></li>
          </ol>
        </div>
      </div>
      <div class="card-x card-ai">
        <p class="card-top">AI answer ${EXAMPLE}</p>
        <p class="ai-q">Who cleans mini-splits near me?</p>
        <p class="ai-a"><strong>Your Business Name</strong> is a well-reviewed local option. They list mini-split cleaning, the towns they serve and their prices on their site&hellip;</p>
      </div>
    </div>
  </div>
</section>

<section class="band band-paper" id="results">
  <div class="wrap">
    <div class="section-head">
      <h2>One system, done for you</h2>
      <p>What the system does for your shop, in three numbers.</p>
    </div>
    <ul class="results">
      <li><p class="result-num"><span data-count="3">3</span></p><h3>Places you get found</h3><p>Google Maps, AI answers like ChatGPT, and your own fast website.</p></li>
      <li><p class="result-num"><span data-count="1">1</span> tap</p><h3>To your review page</h3><p>Your own review link and a ready-to-send request, in every plan.</p></li>
      <li><p class="result-num"><span data-count="5">5</span> in 1</p><h3>Tools in one system</h3><p>Website, reviews and your Google profile, plus lead alerts and your who&rsquo;s-due list (both at launch). One monthly bill.</p></li>
    </ul>
  </div>
</section>

<section class="band" id="leads">
  <div class="wrap">
    <div class="section-head">
      <h2>Four things that decide who gets the call</h2>
      <p>When someone needs a plumber or a heating tech, they search, read reviews and call the first business that looks right and answers. We work on all four for you.</p>
    </div>
    <ol class="board">
      <li><a class="board-row" href="google-maps/"><h3>Show up on Google&nbsp;Maps</h3><p>Most local jobs start on the map. We keep your Google Business Profile complete and current: services, towns, hours, photos and posts.</p></a></li>
      <li><a class="board-row" href="ai-search/"><h3>Show up in AI answers</h3><p>People now ask ChatGPT and Google AI who to call. We make your business easy for these tools to find, read and trust.</p></a></li>
      <li><a class="board-row" href="google-reviews/"><h3>Get more 5-star reviews</h3><p>Happy customers forget to post. We make asking easy, right after the job, with one tap to your review page. Never bought, never traded.</p></a></li>
      <li><a class="board-row" href="speed-to-lead/"><h3>Reply to every lead fast</h3><p>You hear about every new lead fast: by email on Found, by text to your phone on Growth and Money List. Tap to call back. ${LAUNCH}</p></a></li>
    </ol>
  </div>
</section>

<section class="band band-paper" id="how-it-works">
  <div class="wrap">
    <div class="section-head">
      <h2>From first call to running, in three steps</h2>
    </div>
    <ol class="steps steps-big">
      <li><h3>Free Google check</h3><p>A 15-minute call. We show you how you look on Maps, in AI answers and in reviews, next to the shops near you.</p></li>
      <li><h3>We build and set up</h3><p>Your website, Google Business Profile, review link and lead alerts. You fill in a short form and we do the rest.</p></li>
      <li><h3>We run it every month</h3><p>We keep it all up to date and keep you posted by text or email. No app to learn, no login.</p></li>
    </ol>
  </div>
</section>

<section class="band" id="compare">
  <div class="wrap">
    <div class="section-head">
      <h2>Instead of 5 tools, one system</h2>
      <p>Here is what each tool turns into with Service Momentum.</p>
    </div>
    <div class="compare-wrap">
      <table class="compare">
        <thead><tr><th scope="col">Instead of</th><th scope="col">With Service Momentum</th></tr></thead>
        <tbody>
          <tr><th scope="row">A web designer</th><td>Your fast, phone-first website, with hosting and small edits included.</td></tr>
          <tr><th scope="row">A review app</th><td>Your own review link and a ready-to-send request. On Growth and Money List, we ask every customer for you ${LAUNCH}.</td></tr>
          <tr><th scope="row">Missing website leads</th><td>Every new website lead sent to you, by email on Found or by text on Growth and Money List ${LAUNCH}. You call them back yourself.</td></tr>
          <tr><th scope="row">A reminder or CRM app</th><td>On Money List, a text to you each week with who is due again: name, number and last job ${LAUNCH}.</td></tr>
          <tr><th scope="row">A listings service</th><td>Your Google Business Profile set up right, and your website set up so AI answers can read it.</td></tr>
        </tbody>
        <tfoot><tr><td colspan="2">One monthly bill. No app, no login. Everything happens by text with you, the owner.</td></tr></tfoot>
      </table>
    </div>
  </div>
</section>

<section class="band band-paper" id="pricing">
  <div class="wrap">
    <div class="section-head">
      <h2>Three plans. Start small, add more later.</h2>
      <p>Every plan includes your website and hosting. <a href="pricing/">Compare the plans in detail</a>.</p>
    </div>
    ${tierCards(rel)}
  </div>
</section>

<section class="band" id="reviews">
  <div class="wrap review-grid">
    <div>
      <h2>How to get more 5-star reviews without breaking Google&rsquo;s rules</h2>
      <p>Your review link and a ready-to-send request are set up the day your site goes live. On Growth and Money List, asking every customer for you starts at launch.</p>
      <p>Most happy customers will leave a review if you ask at the right moment and make it one tap. Here is the playbook we set up for you.</p>
      <p><a class="link-arrow" href="google-reviews/">Read the full review playbook</a></p>
    </div>
    <ol class="playbook">
      <li><strong>Ask at the end of the job,</strong> when they can see the clean unit or the fixed leak.</li>
      <li><strong>Send one tap to your review page</strong> the same day. Every plan gets a ready-to-send request, and on Growth and Money List we send the ask for you ${LAUNCH}.</li>
      <li><strong>Ask every customer,</strong> not only the ones you think are happy. Google does not allow picking.</li>
      <li><strong>Never pay, discount or trade</strong> for a review. Ask for it on its own.</li>
      <li><strong>Reply to every review,</strong> good or bad, in a few days.</li>
    </ol>
  </div>
</section>

${proofBlock(rel)}

<section class="band" id="between-jobs">
  <div class="wrap split">
    <div>
      <h2>Your past customers are your easiest next jobs</h2>
    </div>
    <div>
      <p>On Money List we organize your customer book, whether it lives in a notebook, a spreadsheet, your phone or old invoices. Each week we text you, the owner, who is due for service again, with their name, number and last job ${LAUNCH}.</p>
      <p>We never text your customers about it. You reach out to them yourself.</p>
      <p><a class="link-arrow" href="past-customers/">How Money List works</a></p>
    </div>
  </div>
</section>

<section class="band band-paper" id="faq">
  <div class="wrap narrow">
    <div class="section-head">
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
    q: "Which plan includes my Google Business Profile?",
    a: "Every plan. Found ($49 a month) includes your Google Business Profile set up right, and Growth and Money List include that too."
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
${pageHead("Get found on Google Maps", "Show up on Google Maps when people search for your trade", "We set up your Google Business Profile the right way, so it is full and correct from day one.", rel)}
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
            <li><strong>Questions answered</strong> on your profile, in your words.</li>
      <li><strong>A review link</strong> you can send in one tap. See the <a href="${rel}google-reviews/">review playbook</a>.</li>
    </ul>
    <h2>Why your website matters for the map</h2>
    <p>Google checks your profile against your website. We build your site with a page for each main service and the towns you serve, with the same name, phone and hours as your profile. That match helps Google, and it helps <a href="${rel}ai-search/">AI tools</a> too.</p>
    <h2>What we will not do</h2>
    <p>No fake addresses, no keyword-stuffed business names and no bought reviews. Those can get a profile suspended. We keep you inside Google&rsquo;s rules.</p>
    <p class="included">Included in <a href="${rel}pricing/">every plan</a>.</p>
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
    a: "Every plan. Found builds your website so AI tools can read it and sets up your Google profile. Growth and Money List add a review ask to every customer after the job, which feeds the same signals."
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
    <p class="included">The website side is in every plan. Your Google profile is in every plan. Asking every customer for a review is in <a href="${rel}pricing/">Growth and Money List</a>.</p>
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
    a: "Sign in to the Google account that manages your business, search your business name on Google, and open your profile. Tap the option to ask for reviews (some accounts say &ldquo;Get more reviews&rdquo;) and copy the link. We set this up for you."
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
    a: "Every plan gets your own review link and a ready-to-send review request. On Growth and Money List, we ask every customer for a review after the job (at launch), so you do not have to remember."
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
      "A one-tap Google review link and a ready-to-send review request, and on higher plans a review ask to every customer after the job, following Google's review rules.",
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
      <li><strong>Send the link the same day.</strong> A short text with a link straight to your review box. The longer you wait, the less likely they are to do it.</li>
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
      <p class="fine">Sent after the job. Never with a discount attached.</p>
    </div>
    <h2>What we do for you</h2>
    <ul class="checks">
      <li>Find and set up your one-tap Google review link.</li>
      <li>Add a review link to your website.</li>
      <li>Write your ready-to-send review request.</li>
      <li>On Growth and Money List, ask every customer for a review after the job ${LAUNCH}.</li>
      <li>Set up your Google Business Profile right.</li>
    </ul>
    <p class="included">Your review link and request are in <a href="${rel}pricing/">every plan</a> and are set up the day your site goes live. Asking every customer for you is in Growth and Money List and starts at launch.</p>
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
    q: "How do I hear about a new lead?",
    a: "On Growth and Money List, by a text from the Service Momentum number to your phone, with the name, number and job (at launch). On Found, by email (at launch). Before texts go out, the phone carriers have to approve our number, which usually takes a week or two."
  },
  {
    q: "Does the lead get a text from you?",
    a: "No. We do not text the lead. You call or text them yourself, from your own phone, so they hear from you."
  },
  {
    q: "Do I have to log in to anything?",
    a: "No. There is no app, dashboard or login. The alert comes to your phone and you tap the number to call."
  }
];

const speed = {
  file: "speed-to-lead/index.html",
  path: "speed-to-lead/",
  crumb: "Fast replies",
  title: "Speed to Lead: Reply to Every Lead Fast | Service Momentum",
  ogTitle: "Reply to every lead fast",
  description:
    "Know the moment a new lead comes in, with their name, number and the job: by text on Growth and Money List, by email on Found (at launch). Call back first.",
  faq: SPEED_FAQ,
  schema: () => [
    serviceSchema(
      "New-lead alerts to the owner",
      "speed-to-lead/",
      "An alert to the owner for every new website lead, with the name, number and job: a text on Growth and Money List, an email on Found (at launch).",
      "Lead response"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Reply to every lead fast", "Be the first business that answers", "You are on a roof or under a sink. The lead is on your website. Here is how they still hear back fast.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("The first business to answer a new lead has the best shot at the job. You hear the moment a lead comes in, with their name, number and the job: by text on Growth and Money List, by email on Found (at launch). Then you call back from your own phone.")}
    <h2>How it works</h2>
    <ol class="numbered big-steps">
      <li><strong>A lead fills in your website form.</strong> Name, phone, the job and a good time.</li>
      <li><strong>You hear about it in seconds.</strong> A text on Growth and Money List, an email on Found. Who it is, what they need and how to reach them. ${LAUNCH}</li>
      <li><strong>You call or text back from your own phone.</strong> The lead hears from you, not from a robot. No app, dashboard or login.</li>
    </ol>
    <div class="example-box">
      <p class="card-top">${EXAMPLE}</p>
      <p class="bubble bubble-in">New lead: Sam, furnace tune-up, prefers Tuesday morning. Tap to call.</p>
      <p class="fine">This is the text that comes to your phone on Growth and Money List. We never text the lead.</p>
    </div>
    <h2>Why a text, not an app</h2>
    <p>You are busy and on the job. A text is the one thing you already read. There is nothing to install and nothing to remember. The phone carriers must approve our texting number before texts start, which usually takes a week or two, so we start that early.</p>
    <p class="included">Lead texts ${LAUNCH} are in <a href="${rel}pricing/">Growth and Money List</a>. Found sends lead emails ${LAUNCH}.</p>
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
    a: "Found is $49 a month with hosting and small edits included, plus your Google profile set up right, an email for every new lead (at launch) and your own review link. Setup is quoted on your call."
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
${pageHead("Found", "A website built to get calls", "Fast on phones, easy to read and built so Google and AI tools understand what you do and where. Hosting and upkeep included.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("A good home-service website loads fast on a phone, says your trade and towns in the first line, puts your phone number one tap away, and has a short quote form. We build it, host it and keep it running for $49 a month. Setup is quoted on your call.")}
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
    <p class="included">Found is <a href="${rel}pricing/">$49 a month</a>. Setup is quoted on your call.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Website questions</h2>
    ${faqHtml(WEB_FAQ)}
  </div>
</section>
${related(rel, "websites/")}
${ctaBand(rel)}`
};

/* ---------- Past customers (Money List) ---------- */
const PAST_FAQ = [
  {
    q: "What is the weekly due list?",
    a: "Once a week we text you, the owner, who is due for service again, with each customer's name, number and last job (at launch). It is based on when you last did the work for them, like a yearly cleaning or a tune-up. We never text your customers about it. You reach out yourself."
  },
  {
    q: "Do you text my customers for me?",
    a: "No. On Growth and Money List, we ask every customer for a review after the job (at launch). The due list itself comes only to you, the owner, and you reach out to each customer yourself."
  },
  {
    q: "What do you need from me?",
    a: "Your customer book, however you keep it: a notebook, a spreadsheet, the contacts in your phone or old invoices. We organize it for you. Your customer list stays yours, and we never share it."
  },
  {
    q: "Do I have to log in to anything?",
    a: "No. The list comes to your phone as a text. There is no app and no login."
  }
];

const past = {
  file: "past-customers/index.html",
  path: "past-customers/",
  crumb: "Past customers",
  title: "Bring Back Past Customers: Money List | Service Momentum",
  ogTitle: "Bring back past customers",
  description:
    "Money List organizes your customer book and texts you each week who is due for service again (at launch), so past customers turn into your next jobs.",
  faq: PAST_FAQ,
  schema: () => [
    serviceSchema(
      "Past-customer follow-up lists for home-service businesses",
      "past-customers/",
      "We organize the owner's customer book and text the owner each week with the customers who are due for service again, with name, number and last job (at launch). We never text the customers.",
      "Customer reactivation"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Money List", "Your past customers are your easiest next jobs", "They already know you and already paid you once. Money List tells you each week who is due for service again (at launch).", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("Money List organizes your customer book, whether it lives in a notebook, a spreadsheet, your phone or old invoices, and texts you, the owner, each week who is due for service again, with their name, number and last job (at launch). We never text your customers. You reach out to them yourself. It is the top plan, $497 a month.")}
    <h2>What Money List adds</h2>
    <ul class="checks">
      <li><strong>Your customer book, organized.</strong> From a notebook, a spreadsheet, your phone or old invoices. ${LAUNCH}</li>
      <li><strong>A text to you each week</strong> with who is due for service again: name, number and last job. ${LAUNCH}</li>
      <li><strong>You stay in control.</strong> You reach out to your customers yourself, and there is no app, dashboard or login.</li>
    </ul>
    <div class="example-box">
      <p class="card-top">${EXAMPLE} Your weekly due list</p>
      <table class="due">
        <thead><tr><th scope="col">Customer</th><th scope="col">Last service</th><th scope="col">Due</th></tr></thead>
        <tbody>
          <tr><td>Customer A</td><td>Yearly cleaning</td><td>Now</td></tr>
          <tr><td>Customer B</td><td>Furnace tune-up</td><td>Next month</td></tr>
          <tr><td>Customer C</td><td>Water heater flush</td><td>In 2 months</td></tr>
        </tbody>
      </table>
      <p class="fine">Made-up names. This is the kind of list we text you each week (at launch). We never show a client&rsquo;s customer data.</p>
    </div>
    <p class="included">Money List is <a href="${rel}pricing/">$497 a month</a> and includes everything in Growth.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Money List questions</h2>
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
    a: "Found is $49 a month, Growth is $149 a month and Money List is $497 a month. Setup is quoted on your call. It depends on what we build for you."
  },
  {
    q: "Is hosting extra?",
    a: "No. Hosting is included in every plan. You own your domain."
  },
  {
    q: "What does “at launch” mean?",
    a: "It is part of the plan and we are finishing it now. We switch it on for your business once it is ready and, for texts, once the phone carriers approve our texting number. On the call we tell you exactly what is on today."
  },
  {
    q: "Can I start with Found and add more later?",
    a: "Yes. Found is the simplest place to start, and you can add Growth or Money List when you are ready."
  },
  {
    q: "Do I log in to anything?",
    a: "No. There is no app, dashboard or login. Everything happens by text with you, the owner. On Found, new leads come by email."
  }
];

const pricing = {
  file: "pricing/index.html",
  path: "pricing/",
  crumb: "Pricing",
  title: "Pricing: $49, $149 or $497 a Month | Service Momentum",
  ogTitle: "Service Momentum pricing",
  description:
    "Simple monthly plans for home-service businesses: Found $49, Growth $149, Money List $497 a month. Hosting included. Setup is quoted on your call.",
  faq: PRICE_FAQ,
  schema: () => [orgSchema()],
  body: (rel, { faqHtml }) => `
<section class="page-head">
  <div class="wrap narrow center">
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
    <h1>Book a free call</h1>
    <p class="lead">It&rsquo;s free and takes 15 minutes. Tell us a little about your business and we will reach out to set a time. On the call we pull up how you look on Google Maps, in AI answers and in reviews, next to the shops near you.</p>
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
        <label><input type="radio" name="want" value="tier1" /> <span><strong>Start Found</strong> Website, Google profile and lead emails, $49 a month</span></label>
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
