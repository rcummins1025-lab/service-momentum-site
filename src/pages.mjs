/**
 * Every word on the marketing pages lives here. scripts/build.mjs turns it
 * into HTML. Rules (Ryan, Dec 11 2026, matches the sales pitch):
 * - Promise only what works today. No "(at launch)" items anywhere.
 * - Website build upfront (custom quote on the call), monthly plan after.
 * - One main button everywhere: "Book your free consultation".
 * - No fake stats, no fake reviews, no client numbers, no "AI does it all".
 *   Made-up data is always labelled "Example". The one stat is Google's own,
 *   word for word from GOOGLE_STAT_SOURCE.
 * - No client names or client sites on public pages (Gavin is shown live on calls).
 * - No dollar amounts on the site (Ryan, Dec 11 update): an affordable one-time
 *   setup fee plus a simple monthly fee for hosting and support, quoted on the call.
 */

export const SITE = {
  url: "https://servicemomentumsystems.com",
  email: "hello@servicemomentumsystems.com",
  // PUT SALES PHONE NUMBER HERE: 10 digits, like "2075550100".
  // While this is empty the site shows no phone number anywhere, so nothing half-done goes live.
  // Once it is set, every page gets a tap-to-call number in the header and the phone button bar.
  salesPhone: ""
};

const PHONE_DIGITS = String(SITE.salesPhone || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
export const PHONE =
  PHONE_DIGITS.length === 10
    ? { tel: "+1" + PHONE_DIGITS, show: `(${PHONE_DIGITS.slice(0, 3)}) ${PHONE_DIGITS.slice(3, 6)}-${PHONE_DIGITS.slice(6)}` }
    : null;

// Google's own numbers, from its "Complete your Business Profile" help page.
export const GOOGLE_STAT_SOURCE = "https://support.google.com/business/answer/10515606";
export const GOOGLE_STAT =
  "Google says customers are 2.7 times more likely to consider a business reputable when they find a complete Business Profile on Google Search and Maps, and 70% more likely to visit.";

const EXAMPLE = `<span class="tag tag-example">Example</span>`;
const CHECK = "Book your free consultation";
// Every "Book your free consultation" button opens this Calendly page (Dec 12, Ryan).
// The 6-field form stays on contact.html for anyone who would rather send their details.
const BOOK = "https://calendly.com/servicemomentum/free-consultation";

const ORG_ID = SITE.url + "/#org";

const orgSchema = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Service Momentum",
  url: SITE.url + "/",
  sameAs: ["https://www.linkedin.com/company/service-momentum"],
  logo: SITE.url + "/assets/sm-logo-512.png",
  image: SITE.url + "/assets/og-image.png",
  email: SITE.email,
  description:
    "Custom websites for local home-service businesses, with the Google Business Profile set up right and every new website lead sent straight to the owner's phone.",
  slogan: "You do great work. Your website should show it.",
  address: { "@type": "PostalAddress", addressLocality: "Kittery", addressRegion: "ME", addressCountry: "US" },
  areaServed: { "@type": "Country", name: "United States" },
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
      description: t.blurb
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
  audience: { "@type": "BusinessAudience", name: "Local, owner-run home-service businesses" }
});

/* ---------- Plans (one source for cards and schema) ---------- */
var TIERS = [
  {
    id: "tier1",
    name: "Found",
    blurb: "Your website hosted and kept running, and your Google Business Profile set up right.",
    items: [
      "Hosting, upkeep and small edits for your website",
      "Your Google Business Profile set up right",
      "Your own review link, plus a ready-to-send review request"
    ]
  },
  {
    id: "tier2",
    name: "Growth",
    pick: true,
    blurb: "Everything in Found, plus fast texts the moment a new website lead comes in.",
    items: [
      "Everything in Found",
      "An instant text alert to your phone with each new website lead: name, number and the job",
      "A fast automatic text reply to each new website lead, so they know you got their message"
    ],
    note: "Texts are turned on as soon as your business texting registration is approved."
  },
  {
    id: "tier3",
    name: "Service Momentum full system",
    blurb: "Everything in Growth, plus follow-up and repeat work built around your shop.",
    items: [
      "Everything in Growth",
      "Automatic follow-up with leads and customers",
      "Past-customer rebooking, so past customers come back for their next job",
      "Built around how your shop works, and walked through on your call"
    ]
  }
];

function buildBox() {
  return `<div class="build-box">
  <div>
    <h3>Step 1: your website build</h3>
    <p>A custom website built for your trade and your towns, for an affordable one-time setup fee. We quote it on your free call, because every business needs something a little different.</p>
  </div>
  <div>
    <h3>Step 2: a monthly plan</h3>
    <p>Once your site is live, a simple monthly fee covers hosting and support. Pick the plan that fits how you work.</p>
  </div>
</div>`;
}

function tierCards(rel, headingLevel = "h3") {
  return `${buildBox()}
<div class="tiers">${TIERS.map(
    (t) => `<article class="tier${t.pick ? " tier-pick" : ""}" id="${t.id}">
  ${t.pick ? '<p class="tier-flag">Our pick</p>' : ""}
  <${headingLevel} class="tier-name">${t.name}</${headingLevel}>
  <p class="tier-blurb">${t.blurb}</p>
  <ul class="checks">${t.items.map((i) => `<li>${i}</li>`).join("")}</ul>
  ${t.note ? `<p class="tier-fine">${t.note}</p>` : ""}
  <a class="btn btn-block${t.pick ? "" : " btn-ghost"}" href="${BOOK}?utm_source=website&amp;utm_content=${t.id}">${CHECK}</a>
</article>`
  ).join("")}</div>
<p class="tier-note"><strong>An affordable one-time setup fee plus a simple monthly fee for hosting and support, quoted on your call.</strong> No surprise bills.</p>
<p class="tier-note">There is no app, dashboard or login. Texts start once the phone carriers approve your business texting registration, which usually takes a week or two.</p>`;
}

function callButton(cls = "btn btn-big btn-ghost-light") {
  return PHONE ? `<a class="${cls}" href="tel:${PHONE.tel}">Call ${PHONE.show}</a>` : "";
}

function ctaBand(rel, title = "See how you look on Google today", text = "On a free 15-minute call we pull up your business on Google Maps, in AI answers and in reviews, next to the businesses near you. You leave with a short list of fixes, whether you work with us or not.") {
  return `<section class="band cta-band">
  <div class="wrap narrow center">
    <h2>${title}</h2>
    <p>${text}</p>
    <div class="btn-row center">
      <a class="btn btn-big" href="${BOOK}">${CHECK}</a>
      ${callButton()}
    </div>
  </div>
</section>`;
}

function peopleBlock() {
  return `<section class="band band-ink people" id="who">
  <div class="wrap narrow">
    <h2>Built by people who have run home-service businesses</h2>
    <p>Our team has owned and run home-service businesses and marketing agencies. We know the trucks, the missed calls and the slow weeks, and we know what gets the phone ringing.</p>
    <p>So we build your website around what brings in jobs: being found on Google, being easy to call, and hearing about every lead fast. You talk to real people who answer.</p>
  </div>
</section>`;
}

function pageHead(kicker, h1, lead, rel, extra = "") {
  return `<section class="page-head">
  <div class="wrap narrow">
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    <div class="btn-row">
      <a class="btn btn-big" href="${BOOK}">${CHECK}</a>
      ${callButton()}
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
    ["websites/", "A website built to get calls", "Custom built, fast on phones, hosted for you."],
    ["google-maps/", "Get found on Google Maps", "Your Google Business Profile set up right."],
    ["ai-search/", "Show up in AI answers", "Make your business easy for ChatGPT and Google AI to find and trust."],
    ["google-reviews/", "Get more 5-star reviews", "Your review link and the honest way to ask."],
    ["speed-to-lead/", "Hear about every lead fast", "New website leads sent straight to you."]
  ].filter(([p]) => p !== skip);
  return `<section class="band">
  <div class="wrap">
    <h2 class="h-small">What else we do</h2>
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
    a: "We build custom websites for local home-service businesses, set up your Google Business Profile, and send every new website lead straight to you. You pay once for the website build, then a monthly plan keeps it running."
  },
  {
    q: "Who is it for?",
    a: "Owner-run local home-service businesses: HVAC and mini-split, plumbing, water heaters, boilers, electrical, chimney, septic, tree work and similar trades. It fits best if you already do good work and want more people to find you and call you."
  },
  {
    q: "How much does it cost?",
    a: "An affordable one-time setup fee for your website build, plus a simple monthly fee for hosting and support. We quote both on your free 15-minute call, because they depend on what we build for you. See the <a href=\"pricing/\">plans</a>."
  },
  {
    q: "Do you guarantee rankings, leads or reviews?",
    a: "No. Nobody can honestly promise a spot on Google Maps or in an AI answer, and we never will. What we do is build a site that is easy to call from, set up the things Google looks at, and make it easy for happy customers to leave a review."
  },
  {
    q: "Do you contact my customers?",
    a: "No. New leads come to you, the owner, and you call them back yourself. You also get your own review link and a ready-to-send review request to share with your customers."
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
    q: "What happens on the free consultation?",
    a: "It is a 15-minute call. We search for your service and town the way a customer would, then look at your website, your Google Maps listing, your reviews and what AI tools say, next to the businesses near you. You get a short list of fixes either way."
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
  title: "Websites for Home-Service Businesses | Service Momentum",
  ogTitle: "You do great work, but your website doesn't show it",
  description:
    "Custom websites for 1 to 5 truck home-service businesses, your Google Business Profile set up right, and website leads sent straight to you.",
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
<section class="hero hero-light">
  <div class="wrap hero-center">
    <h1>You do great work, but your website doesn&rsquo;t show&nbsp;it.</h1>
    <p class="lead">We fix that for local home-service businesses:</p>
    <ul class="checks hero-list">
      <li>A custom website built for your trade and your towns</li>
      <li>Your Google Business Profile set up right</li>
      <li>Website leads sent straight to your phone</li>
    </ul>
    <div class="btn-row center">
      <a class="btn btn-big" href="${BOOK}">${CHECK}</a>
      ${callButton("btn btn-big btn-ghost")}
    </div>
    <p class="hero-note">On the call: a free, quick 15-minute look at how your shop shows up on Google and how fast your leads hear back from you.</p>
    <p class="hero-stat">${GOOGLE_STAT} <a href="${GOOGLE_STAT_SOURCE}" rel="noopener" target="_blank">Source: Google</a></p>
  </div>
</section>

<section class="band band-paper" id="how-it-works">
  <div class="wrap">
    <div class="section-head">
      <h2>From first call to running, in three steps</h2>
    </div>
    <ol class="steps steps-big">
      <li><h3>Free consultation</h3><p>A 15-minute call. We show you how your website, Google profile and reviews look next to the businesses near you.</p></li>
      <li><h3>We build your website</h3><p>A custom site for your trade and towns, plus your Google Business Profile set up right. You fill in a short form and we do the rest.</p></li>
      <li><h3>We keep it running</h3><p>Your monthly plan covers hosting, support and small edits. No app to learn, no login.</p></li>
    </ol>
  </div>
</section>

<section class="band" id="local-jobs">
  <div class="wrap jobs-grid">
    <div>
      <h2>A website that brings in real local jobs</h2>
      <p>Your website has one job: turn people searching near you into calls and booked work.</p>
      <ol class="playbook">
        <li><strong>Found when they search.</strong> Your trade and towns on every page, and your Google Business Profile set up right, so you show up on Google Search and Maps.</li>
        <li><strong>Easy to call.</strong> A tap-to-call button and a short quote form on every page, fast on a phone.</li>
        <li><strong>Trusted before they call.</strong> Your real Google reviews right on your site.</li>
        <li><strong>Every lead reaches you.</strong> On Growth, each new website lead is texted to your phone, so you can call back first.</li>
      </ol>
      <h3>Built to pay for itself</h3>
      <p>A few new local jobs can cover your website. On your call we look at what one job is worth to you next to the monthly fee, so you can see for yourself how many jobs it takes.</p>
    </div>
    <div class="hero-art">
      <div class="phone" role="img" aria-label="Example with made-up info: an owner's phone showing one text message that just came in. It reads: New lead: Mike, mini-split cleaning, Portland. Call back: (207) 555-0142. Asked: can you come this week?">
        <div class="phone-screen" aria-hidden="true">
          <div class="msg-status"><span>9:41</span><span class="msg-bars"></span></div>
          <div class="msg-head">
            <span class="msg-back">&lsaquo;</span>
            <span class="msg-avatar">SM</span>
            <span class="msg-name">New Leads</span>
          </div>
          <p class="msg-time">Today 9:41 AM</p>
          <p class="msg-bubble">New lead: Mike, mini-split cleaning, Portland. Call back: (207) 555-0142. Asked: can you come this week?</p>
          <div class="msg-input"><span>Text Message</span></div>
        </div>
      </div>
      <p class="art-caption">Example with made-up info: the text you get on Growth when a new website lead comes in.</p>
    </div>
  </div>
</section>

<section class="band band-paper" id="pricing">
  <div class="wrap">
    <div class="section-head">
      <h2>Your website first, then one of three monthly plans</h2>
      <p><a href="pricing/">Compare the plans in detail</a>.</p>
    </div>
    ${tierCards(rel)}
  </div>
</section>

<section class="band" id="reviews">
  <div class="wrap review-grid">
    <div>
      <h2>Our 5-star review playbook, built into your website</h2>
      <p>We give you a simple, custom playbook for getting more 5-star reviews without breaking Google&rsquo;s rules: your own review link, a ready-to-send request, and when to ask.</p>
      <p>Then your real Google reviews go right on your website, so a new customer sees what your past customers say before they call.</p>
      <div class="review-slot">
        <p class="review-slot-label">Example layout</p>
        <p class="review-slot-text">A real review from your Google profile goes here, in your customer&rsquo;s own words, with their first name and the date.</p>
      </div>
      <p><a class="link-arrow" href="google-reviews/">Read the full review playbook</a></p>
    </div>
    <ol class="playbook">
      <li><strong>Ask at the end of the job,</strong> when they can see the clean unit or the fixed leak.</li>
      <li><strong>Send one tap to your review page</strong> the same day, with your ready-to-send request.</li>
      <li><strong>Ask every customer,</strong> not only the ones you think are happy. Google does not allow picking.</li>
      <li><strong>Never pay, discount or trade</strong> for a review. Ask for it on its own.</li>
      <li><strong>Reply to every review,</strong> good or bad, in a few days.</li>
    </ol>
  </div>
</section>

${peopleBlock()}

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
    a: "Every plan. Your Google Business Profile is set up right as part of your website build, and both monthly plans keep it."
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
    <p class="included">Included with <a href="${rel}pricing/">every website we build</a>.</p>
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
    a: "Every website we build. We build your site so AI tools can read it and set up your Google profile, and both monthly plans keep it running."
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
    <p class="included">The website side and your Google profile come with <a href="${rel}pricing/">every website we build</a>.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>AI answer questions</h2>
    ${faqHtml(AI_FAQ)}
  </div>
</section>
${related(rel, "ai-search/")}
${ctaBand(rel, "Find out what AI says about you", "On the free consultation we ask the AI tools about your trade and town, live, and show you what comes back.")}`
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
    a: "Every plan gets your own review link and a ready-to-send review request, so asking takes you one tap."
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
      "A one-tap Google review link and a ready-to-send review request for the owner to send, following Google's review rules.",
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
      <li>Set up your Google Business Profile right.</li>
    </ul>
    <p class="included">Your review link and request are in <a href="${rel}pricing/">every plan</a> and are set up the day your site goes live.</p>
  </div>
</section>
<section class="band band-paper">
  <div class="wrap narrow">
    <h2>Review questions</h2>
    ${faqHtml(REVIEW_FAQ)}
  </div>
</section>
${related(rel, "google-reviews/")}
${ctaBand(rel, "See your reviews next to the businesses near you", "On the free consultation we compare your reviews with your nearest rivals and show you where to start.")}`
};

/* ---------- Speed to lead ---------- */
const SPEED_FAQ = [
  {
    q: "What is speed to lead?",
    a: "It is how fast a new lead hears back from you after they call, text or fill in your form. People often reach out to more than one business, so the first one that answers has a better shot at the job."
  },
  {
    q: "How do I hear about a new lead?",
    a: "On Growth, by a text to your phone with the name, number and job. Before texts start, the phone carriers have to approve your texting number, which usually takes a week or two."
  },
  {
    q: "Does the lead get a text from you?",
    a: "Yes, on Growth. Each new website lead gets a short automatic text reply, so they know you got their message. Then you call or text them back yourself, from your own phone. Texts are turned on as soon as your business texting registration is approved."
  },
  {
    q: "Do I have to log in to anything?",
    a: "No. There is no app, dashboard or login. The alert comes to you and you tap the number to call."
  }
];

const speed = {
  file: "speed-to-lead/index.html",
  path: "speed-to-lead/",
  crumb: "Fast replies",
  title: "Speed to Lead: Hear About Every Lead Fast | Service Momentum",
  ogTitle: "Hear about every lead fast",
  description:
    "On Growth, know the moment a new website lead comes in, with their name, number and the job, while the lead gets a fast text reply. Call back first.",
  faq: SPEED_FAQ,
  schema: () => [
    serviceSchema(
      "New-lead alerts to the owner",
      "speed-to-lead/",
      "On the Growth plan, a text to the owner's phone for every new website lead, with the name, number and job, plus a short automatic text reply to the lead.",
      "Lead response"
    )
  ],
  body: (rel, { faqHtml }) => `
${pageHead("Hear about every lead fast", "Be the first business that answers", "You are on a roof or under a sink. The lead is on your website. Here is how you still hear about it fast.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("The first business to answer a new lead has the best shot at the job. On Growth, every new website lead is texted straight to your phone, with their name, number and the job, and the lead gets a fast text reply so they know you got their message. Then you call back from your own phone.")}
    <h2>How it works</h2>
    <ol class="numbered big-steps">
      <li><strong>A lead fills in your website form.</strong> Name, phone, the job and a good time.</li>
      <li><strong>You get a text right away.</strong> Who it is, what they need and how to reach them.</li>
      <li><strong>The lead gets a fast text reply.</strong> A short automatic message, so they know you got their request.</li>
      <li><strong>You call or text back from your own phone.</strong> The real conversation is with you. No app, dashboard or login.</li>
    </ol>
    <div class="example-box">
      <p class="card-top">${EXAMPLE}</p>
      <p class="bubble bubble-in">New lead: Sam, furnace tune-up, prefers Tuesday morning. Tap to call.</p>
      <p class="fine">This is the kind of text that comes to your phone on Growth. The lead also gets a short automatic reply.</p>
    </div>
    <h2>Why a text, not an app</h2>
    <p>You are busy and on the job. A text is the one thing you already read. There is nothing to install and nothing to remember. Texts, including the automatic reply to each lead, are turned on as soon as your business texting registration is approved. That usually takes a week or two, so we start it early.</p>
    <p class="included">Lead texts to your phone and the automatic reply to each lead are in <a href="${rel}pricing/">Growth</a>.</p>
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
    a: "An affordable one-time setup fee for the build, plus a simple monthly fee for hosting and support, both quoted on a free 15-minute call. Found includes hosting and small edits. Growth adds a text to your phone for every new lead."
  }
];

const websites = {
  file: "websites/index.html",
  path: "websites/",
  crumb: "Websites",
  title: "Websites for HVAC and Plumbing Pros | Service Momentum",
  ogTitle: "A website built to get calls",
  description:
    "Custom, phone-first websites for home-service businesses, built to get calls and be read by Google and AI. Setup fee and monthly fee quoted on a free call.",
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
${pageHead("Websites", "A custom website built to get calls", "You do great work. Your website should show it: fast on phones, easy to call from, and built so Google and AI tools understand what you do and where.", rel)}
<section class="band">
  <div class="wrap narrow prose">
    ${answer("A good home-service website loads fast on a phone, says your trade and towns in the first line, puts your phone number one tap away, and has a short quote form. We build it for an affordable one-time setup fee, then host it and support it for a simple monthly fee, both quoted on your call.")}
    <h2>What every site gets</h2>
    <ul class="checks">
      <li><strong>Phone-first design</strong> with call and quote buttons always in reach.</li>
      <li><strong>A short quote form</strong> for new requests. On Growth, each one is texted straight to your phone.</li>
      <li><strong>A page for each main service</strong> and the towns you serve.</li>
      <li><strong>Built for search and AI.</strong> Titles, structured data, an FAQ, a sitemap and an llms.txt file.</li>
      <li><strong>Fast.</strong> No heavy themes or page builders.</li>
      <li><strong>Hosting, security and upkeep included.</strong> No surprise hosting bills.</li>
      <li><strong>You own your domain.</strong></li>
    </ul>
    <p class="included">The setup fee and monthly fee are quoted on your call. <a href="${rel}pricing/">See what each plan includes</a>.</p>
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

/* ---------- Pricing ---------- */
const PRICE_FAQ = [
  {
    q: "How much does Service Momentum cost?",
    a: "An affordable one-time setup fee for your website build, plus a simple monthly fee for hosting and support. We quote both on a free 15-minute call, because they depend on what we build for you."
  },
  {
    q: "Is hosting extra?",
    a: "No. Hosting is included in every plan. You own your domain."
  },
  {
    q: "Can I start with Found and add Growth later?",
    a: "Yes. Found is the simplest place to start, and you can add Growth when you want new leads texted to your phone."
  },
  {
    q: "Do I log in to anything?",
    a: "No. There is no app, dashboard or login. On Growth, new leads are texted to your phone."
  }
];

const pricing = {
  file: "pricing/index.html",
  path: "pricing/",
  crumb: "Pricing",
  title: "Pricing: Website Build and Monthly Plans | Service Momentum",
  ogTitle: "Service Momentum pricing",
  description:
    "An affordable one-time setup fee plus a simple monthly fee for hosting and support, quoted on a free call. Compare our three monthly plans.",
  faq: PRICE_FAQ,
  schema: () => [orgSchema()],
  body: (rel, { faqHtml }) => `
<section class="page-head">
  <div class="wrap narrow center">
    <h1>Your website first, then one of three monthly plans</h1>
    <p class="lead">An affordable one-time setup fee plus a simple monthly fee for hosting and support, quoted on your call. Here is what each plan includes.</p>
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
${ctaBand(rel, "Not sure where to start?", "Book a free consultation. We will show you where you stand, what we would build, and what it costs.")}`
};

/* ---------- Contact: free consultation ---------- */
const contact = {
  file: "contact.html",
  path: "contact.html",
  crumb: "Free consultation",
  title: "Book Your Free Consultation | Service Momentum",
  ogTitle: "Book your free consultation with Service Momentum",
  description:
    "Book a free 15-minute consultation. We show you how your home-service business looks on Google Maps, in AI answers and in reviews.",
  form: true,
  bodyClass: "page-contact",
  schema: () => [
    {
      "@type": "ContactPage",
      name: "Book your free consultation",
      url: SITE.url + "/contact.html",
      about: { "@id": ORG_ID }
    }
  ],
  body: () => `
<section class="page-head page-head-tight">
  <div class="wrap narrow">
    <h1>Book your free consultation</h1>
    <p class="lead">It&rsquo;s free and takes 15 minutes. Pick a time for a quick phone call that suits you.${PHONE ? ` Or call us now at <a href="tel:${PHONE.tel}">${PHONE.show}</a>.` : ""}</p>
    <div class="btn-row">
      <a class="btn btn-big" href="${BOOK}">Pick a time for your call</a>
    </div>
    <p class="form-lead">Would you rather send your details? Fill in the form below and we will call you to set it up.</p>
  </div>
</section>
<section class="band band-form">
  <div class="wrap form-grid">
    <form id="lead-form" class="lead-form" novalidate>
      <noscript><p class="form-status err">This form needs JavaScript. Email <a href="mailto:${SITE.email}">${SITE.email}</a> and we will set up your call.</p></noscript>
      <div class="field-row">
        <label class="field">Your name<input name="name" autocomplete="name" required maxlength="80" /></label>
        <label class="field">Business name<input name="business_name" autocomplete="organization" required maxlength="120" /></label>
      </div>
      <div class="field-row">
        <label class="field">Phone<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="25" /></label>
        <label class="field">Email<input name="email" type="email" autocomplete="email" inputmode="email" required maxlength="120" /></label>
      </div>
      <label class="field">Best time to contact you<select name="best_time" required>
        <option value="">Choose a time</option>
        <option>Morning</option>
        <option>Midday</option>
        <option>Afternoon</option>
        <option>Evening</option>
        <option>Any time</option>
      </select></label>
      <label class="field">Anything we should know? <span class="opt">(optional)</span><textarea name="note" rows="3" maxlength="500" placeholder="Your trade, the towns you serve, anything else"></textarea></label>
      <input type="hidden" name="want" id="want-field" value="consultation" />
      <input type="hidden" name="plan" id="plan-field" value="" />
      <input type="hidden" name="source" id="referral-source" value="direct" />
      <div class="trap" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off" /></label></div>
      <div class="consents">
        <!-- SMS opt-in: the wording below is quoted word for word on
             sms-consent.html for the A2P registration. Do not change it
             without updating the registration and that page together. -->
        <label class="consent">
          <input type="checkbox" name="sms_consent" value="yes" />
          <span>I agree to receive text messages from T&amp;R Growth / ServiceMomentum about my inquiry at the phone number I provided. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any purchase. See our <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a> and <a href="terms.html#sms-terms" target="_blank" rel="noopener">Terms of Service</a>.</span>
        </label>
        <label class="consent">
          <input type="checkbox" name="contact_consent" value="yes" required />
          <span>I agree that Service Momentum may contact me about this request using the details I provided. Consent is not a condition of any purchase.</span>
        </label>
      </div>
      <p class="form-error" id="form-error" role="alert"></p>
      <button class="btn btn-big btn-block" type="submit" id="lead-submit">${CHECK}</button>
      <p class="form-status" id="form-status" role="status" hidden></p>
    </form>
    <div class="form-success" id="lead-success" hidden tabindex="-1">
      <h2 id="lead-success-title">Got it. Thank you.</h2>
      <p>We will call you soon to set a time. If you want to add anything, email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    </div>
    <aside class="form-side">
      <h2 class="h-small">What happens next</h2>
      <ol class="numbered">
        <li>We call you to set a time that works.</li>
        <li>Before the call, we look you up on Google Maps, in AI answers and in reviews.</li>
        <li>On the call, we show you what we found and a short list of fixes.</li>
      </ol>
      <p>Prefer email? <a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <p class="fine">We only text you if you tick the text box. No spam, no list selling.</p>
    </aside>
  </div>
</section>`
};

export const PAGES = [home, maps, ai, reviews, speed, websites, pricing, contact];
