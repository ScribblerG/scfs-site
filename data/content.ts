// Central content file for Sales Coach for Startups.
// All site-wide strings, URLs, and structured copy live here
// so they can be changed in one place and propagated everywhere.

export const SITE = {
  name: "Sales Coach for Startups",
  domain: "salescoachforstartups.com",
  url: "https://salescoachforstartups.com",
  tagline: "Sales coaching for technical founders.",
  description:
    "You can build anything. Selling is the wall. Sales coaching for technical founders, from someone who sold for startups for thirty years and went and built one himself.",
} as const;

export const FOUNDER = {
  name: "Glenn Donovan",
  title: "Founder & Sales Coach",
} as const;

// Site-wide CTAs route to /contact, which acts as the booking funnel.
// The actual external booking link lives in BOOKING_DIRECT_URL,
// used only on /contact itself. When the booking system is replaced,
// update only BOOKING_DIRECT_URL.
export const BOOKING_URL = "/contact";

export const BOOKING_DIRECT_URL =
  "https://outlook.office.com/bookwithme/user/4d9a1c716a774eafa6e2b0d347dee2fc@salescoachforstartups.com/meetingtype/Br6BfgzJ_UWS9fEKm63nXQ2?bookingcode=795b9519-00ec-46b1-b8de-89ab74db3d8f&anonymous&ismsaljsauthenabled";

export const CONTACT_EMAIL = "glenn@salescoachforstartups.com";

export const RELATED = {
  xscribe: "https://xscribeai.com",
} as const;

// Homepage hero copy. Kept deliberately spare — the hero's only job is
// to make the prospect feel seen. Credibility lives in Section 3.
export const HERO = {
  headlineLine1: "You can build anything.",
  headlineLine2: "Selling is the wall.",
  subhead: "Sales coaching for technical founders.",
} as const;

// Credibility line — used in Section 3 of the homepage,
// where the prospect is asking "ok, who is this guy?"
export const CREDIBILITY_LEDE =
  "From someone who sold for startups for thirty years and went and built one himself.";

// The five-phase method. Used on the homepage grid and the /method page.
export const PHASES = [
  {
    number: "01",
    title: "Validation & Power Positioning",
    short:
      "Is the market actually there? Who do you actually beat, and why? Power Positioning is a B2B sales positioning method I've built on an old GE marketing technique and refined over twenty years. The output is a position you can defend in any room — and the messaging that flows from it.",
  },
  {
    number: "02",
    title: "ICP & Signals",
    short:
      "From the position, the ideal customer becomes obvious. From there, we define the firmographics, the buying triggers, and the observable signals that surface the right prospects at the right time. Output: a targetable market, not a wishlist.",
  },
  {
    number: "03",
    title: "Demand generation",
    short:
      "Outbound, email, phone, live prospecting — shows, meetups, and a few channels most founders haven't tried. Designed to fit your team and your runway, not someone else's playbook.",
  },
  {
    number: "04",
    title: "AI-augmented outreach",
    short:
      "Personalization at human scale, using Claude Cowork. The quality you'd hand-craft for your top ten prospects, applied to the next two hundred.",
  },
  {
    number: "05",
    title: "Weekly sales coaching",
    short:
      "A planning session up front. Then I show up every week as your fractional sales manager: pipeline review, activity check, forecast, deal coaching — until the engine runs without me.",
  },
] as const;

// Power Positioning pillars. Used on /power-positioning and as a teaser on the homepage.
export const PILLARS = [
  {
    number: "01",
    title: "The Customer Picture",
    short:
      "Build the ideal customer in vivid detail through a brand ladder exercise. Who they are, what their world looks like, what they read, what pain they feel, what opportunity your product unlocks. The focusing question: To whom, for what?",
  },
  {
    number: "02",
    title: "The Competitive Field",
    short:
      "An in-depth analysis of alternatives, substitutes, and direct competitors — and how they message. Most products in a category sound the same. Knowing exactly how the field sounds is the first step to being different.",
  },
  {
    number: "03",
    title: "The Differentiated Narrative",
    short:
      "A core message that you don't have to rehearse. It fits so naturally and you believe it so completely that taglines, site copy, prospecting scripts, and templates flow from it with ease.",
  },
] as const;

// Engagement tiers. Used on the homepage and /work-with-me.
export const ENGAGEMENT_TIERS = {
  intro: {
    label: "Free 30-minute intro call",
    description:
      "A first conversation. We see if there's a fit, and you get a feel for how I work. No deck, no pitch.",
    cta: "Book a free 30",
    url: BOOKING_URL,
  },
  workingSession: {
    label: "60-minute working session",
    price: "$300",
    description:
      "Got a specific problem and want focused working time without a bigger commitment? Bring it to a paid session. Same approach, all hour on your problem.",
    cta: "Book a working session",
    // TODO Stage 5: replace with Stripe checkout URL once integrated
    url: BOOKING_URL,
  },
  engagement: {
    label: "Engagement",
    description:
      "Project work (Phases 1–4) or weekly sales coaching, or both. For founders who need a partner, not just an advisor.",
    cta: "How engagements work",
    url: "/work-with-me",
    weeklyCoachingPrice: "$1,200/month, month-to-month",
  },
} as const;
