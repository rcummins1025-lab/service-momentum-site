---
name: Service Momentum
description: Night-shift dispatch board. Deep navy, one working blue, plain system type, and real-looking examples of the owner's phone.
colors:
  navy-deep: "#050B1D"
  navy: "#0A1430"
  navy-lift: "#13224A"
  blue: "#3B8CFF"
  blue-ink: "#1F5FCC"
  white: "#FFFFFF"
  paper: "#F6F8FC"
  ink: "#0E1A36"
  muted: "#4A5675"
  line: "#DCE2EE"
  line-dark: "#26365F"
  gold: "#F5B423"
  green: "#1E8E5A"
typography:
  display:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.6rem, 9.6vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 0.98
  headline:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2rem, 5.6vw, 3rem)"
    fontWeight: 800
  title:
    fontFamily: "-apple-system, 'SF Pro Text', Inter, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 720
  body:
    fontFamily: "-apple-system, 'SF Pro Text', Inter, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, 'SF Pro Text', Inter, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    letterSpacing: "0.12em"
rounded:
  card: "14px"
  button: "10px"
spacing:
  wrap: "1120px"
  touch: "48px"
components:
  button-primary:
    backgroundColor: "{colors.blue-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    height: "48px"
  button-on-dark:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.button}"
    height: "48px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: Service Momentum

Written by Impeccable's `document` step, done by hand from the skill's own rules
(scan mode). Source: `styles.css` and the pages in the site rebuild (PR #9,
branch `claude/sm-site-rebuild`, not merged yet). The live pages on `main` use
the same navy and blue family with older token names; once PR #9 merges, this
file matches the live site. The `.impeccable/design.json` sidecar was skipped.

## 1. Overview

**Creative North Star: "The Night-Shift Dispatch Board"**

Dark navy like a truck cab before sunrise, one bright working blue for the
thing you tap, and plain phone-native type. The page shows the owner what their
own phone and Google listing will look like, using clearly labelled examples,
then gets out of the way so they can book a call.

It is not a marketing agency site. No stock photos of handshakes, no
growth-chart hero, no buzzwords, no "AI-powered" shine.

**Key Characteristics:**
- Dark navy hero bands, light paper sections, white cards.
- One action color (blue). Gold and green are only for stars and "done" marks.
- System font stack, heavy weights, tight headlines, 17px body.
- Example screens (Maps list, AI answer, text bubble) carry the story.

## 2. Colors

### Primary
- **Working Blue** (#3B8CFF): the action color on dark bands; hero buttons and highlights.
- **Blue Ink** (#1F5FCC): the action color on light sections; buttons and links.

### Neutral
- **Navy Deep** (#050B1D), **Navy** (#0A1430), **Navy Lift** (#13224A): hero, header and dark bands.
- **Paper** (#F6F8FC) and **White** (#FFFFFF): light sections and cards.
- **Ink** (#0E1A36) and **Muted** (#4A5675): body text on light.
- **Line** (#DCE2EE) and **Line Dark** (#26365F): hairlines on light and dark.

### Accent (small doses)
- **Star Gold** (#F5B423): review stars only.
- **Done Green** (#1E8E5A): check marks only.

### Named Rules
**The One Blue Rule.** Blue means "tap this". Nothing else on the page is blue
enough to compete with the booking button.

## 3. Typography

**Display and headlines:** Barlow Semi Condensed 800 (SIL Open Font License),
self-hosted in `assets/fonts/`, latin only, the 800 file preloaded. It reads
like lettering on a truck door or a road sign: sturdy, plain, made for trades.
**Body, labels and buttons:** the phone's own system font (SF Pro on iPhone,
Roboto on Android). It loads instantly and looks like the owner's phone.

### Hierarchy
- **Display** (800, clamp 2.6rem to 4.6rem, 0.98): one per page, the hero promise.
- **Headline** (800, clamp 2rem to 3rem): section titles. Board rows and plan prices use the same face.
- **Title** (system, 720, 1.15rem): card titles.
- **Body** (system, 400, 17px, 1.6): reading text, capped near 65 characters.
- No eyebrow labels above headings (removed Dec 9). The heading carries itself.

## 4. Layout

Mobile first, built for a 390px phone. Single column, then a centered 1120px
wrap on desktop. A fixed bottom bar on phones keeps "Book your free consultation" in
thumb reach. Sections alternate navy and paper.

## 5. Elevation & Depth

Flat. Depth comes from navy against paper. No glows, blur or sparkle icons
(removed Dec 9). Cards use a thin line, not heavy shadows.

## 6. Shapes

Cards round at 14px, buttons at 10px. No pill tags or badges: "Example" is plain
uppercase text (Dec 9). No "(at launch)" items (Dec 11). Buttons are at
least 48px tall.

## 7. Components

- **Buttons:** solid blue (Blue Ink on light, Working Blue with navy text on
  dark), plus a ghost outline for the second choice.
- **Home order (Dec 11, Ryan):** white first screen (blue headline, what we sell,
  Google's stat, one centered "Book your free consultation" button), 3 steps,
  "A website that brings in real local jobs" (with the example phone), plans,
  reviews playbook, experience band, FAQ, closing call to action. No client names
  or screenshots on public pages. The header is white, so the blue logo needs no badge.
- **Example phone:** in the local jobs section (no longer in the hero). One
  Messages-style lead text with a 555-01xx number and a plain caption that says
  it is made-up info.
- **Steps:** big blue numerals, no filled circles.
- **Reviews:** the playbook, plus a dashed "Example layout" slot showing where a
  real Google review goes on their site. No stars, no made-up reviews.
- **Motion:** new-lead text drops in once; sections below the first screen rise
  in once as they enter view. Nothing is hidden
  by default (no opacity 0 in CSS), so print, full-page captures and no-JS show
  everything. All off for reduced motion.
- **Mobile bar on home:** hidden in CSS, shown by JS only after the hero buttons
  scroll off the top. Other pages show it as before.
- **Experience band:** one short navy section on the team's background running
  home-service businesses and agencies. No dollar figure, logos, counts,
  testimonials or made-up stats. The only stat is Google's, with its link.
- **Plan cards:** a "Step 1 build, Step 2 monthly plan" note, then two plans;
  the recommended one gets a blue border and an "Our pick" flag.
- **FAQ:** native details/summary rows.
- **Booking form:** short form on contact page; mobile bottom bar links to it.

## 8. Do's and Don'ts

### Do:
- **Do** keep one blue action per screen and make it say what happens ("Book your free consultation").
- **Do** label every made-up screen as an example.
- **Do** keep "Based in Maine" in the footer.
- **Do** use trade words owners use (jobs, trucks, tune-ups, callbacks).

### Don't:
- **Don't** show T&R Growth, TNR or the old tnrgrowthagency.com email anywhere public.
- **Don't** invent stats, testimonials or client logos.
- **Don't** use purple or rainbow gradients (reads as generic AI site).
- **Don't** shrink tags or labels below 11px.
