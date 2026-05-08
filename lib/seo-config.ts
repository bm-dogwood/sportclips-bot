// lib/seo-config.ts
// Central SEO configuration for SportClips.bot

export const SITE_CONFIG = {
  name: "SportClips.bot",
  url: "https://sportclips.bot",
  description:
    "Find Sport Clips locations near you, check in online, compare prices vs Supercuts, and discover the MVP experience. Real-time store locator and competitor intel.",
  twitterHandle: "@sportclipsbot",
  locale: "en_US",
};

// ─────────────────────────────────────────────────────────────
// Page-level metadata — one entry per route
// ─────────────────────────────────────────────────────────────
export type PageMeta = {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  schema?: object | object[];
};

export const PAGE_META: Record<string, PageMeta> = {
  // ── Main pages ──────────────────────────────────────────────
  home: {
    title: "Sport Clips Locator & Competitor Intel | SportClips.bot",
    description:
      "Find Sport Clips near you, check in online, compare prices vs Supercuts, and learn about the MVP experience. The #1 Sport Clips resource.",
    keywords: [
      "sport clips near me",
      "sport clips locator",
      "sport clips online check in",
      "sport clips hours",
      "sport clips prices",
    ],
  },

  checkin: {
    title: "Sport Clips Online Check-In — Skip the Wait | SportClips.bot",
    description:
      "Check in online at Sport Clips before you arrive. See estimated wait times and hold your place in line at any location.",
    keywords: [
      "sport clips online check in",
      "sport clips check in",
      "sport clips wait time",
      "sport clips appointment",
    ],
  },

  mvp: {
    title: "What Is the Sport Clips MVP Experience? | SportClips.bot",
    description:
      "Learn everything about the Sport Clips MVP Experience — shampoo, hot towel, massaging shampoo bowl, and more. Is it worth the upgrade?",
    keywords: [
      "sport clips mvp experience",
      "sport clips mvp",
      "sport clips mvp price",
      "sport clips mvp worth it",
    ],
  },

  // ── Hidden SEO content pages (not in nav, ARE in sitemap) ──
  "sport-clips-vs-supercuts": {
    title: "Sport Clips vs Supercuts: Price, Quality & Wait Times (2025)",
    description:
      "Detailed comparison of Sport Clips vs Supercuts — haircut prices, services, wait times, loyalty programs, and which is better for men and boys.",
    keywords: [
      "sport clips vs supercuts",
      "sport clips vs supercuts price",
      "supercuts vs sport clips quality",
      "best mens haircut chain",
      "sport clips or supercuts",
    ],
    canonical: "https://sportclips.bot/sport-clips-vs-supercuts",
  },

  "sport-clips-prices": {
    title: "Sport Clips Prices & Haircut Costs 2025 — Full Menu",
    description:
      "Complete Sport Clips price list for 2025. Championship haircut, MVP Experience, kids cuts, and add-on service costs at locations nationwide.",
    keywords: [
      "sport clips prices",
      "sport clips haircut price",
      "sport clips cost 2025",
      "sport clips menu prices",
      "how much is sport clips",
    ],
    canonical: "https://sportclips.bot/sport-clips-prices",
  },

  "sport-clips-hours": {
    title: "Sport Clips Hours — What Time Does Sport Clips Close?",
    description:
      "Sport Clips store hours by day, including Sunday hours, holiday hours, and how to find the exact schedule for your nearest location.",
    keywords: [
      "sport clips hours",
      "sport clips sunday hours",
      "what time does sport clips close",
      "sport clips holiday hours",
      "sport clips open today",
    ],
    canonical: "https://sportclips.bot/sport-clips-hours",
  },

  "sport-clips-near-me": {
    title: "Sport Clips Near Me — Find the Closest Location Fast",
    description:
      "Instantly find the nearest Sport Clips location using GPS. Get directions, hours, phone numbers, and live wait times for Sport Clips stores near you.",
    keywords: [
      "sport clips near me",
      "sport clips locations near me",
      "find sport clips",
      "sport clips store locator",
      "nearest sport clips",
    ],
    canonical: "https://sportclips.bot/sport-clips-near-me",
  },

  "sport-clips-reviews": {
    title: "Sport Clips Reviews — Ratings Across All Locations (2025)",
    description:
      "Aggregated Sport Clips reviews from Google, Yelp, and Facebook. Find the highest-rated Sport Clips near you before you book.",
    keywords: [
      "sport clips reviews",
      "sport clips rating",
      "sport clips yelp",
      "is sport clips good",
      "sport clips customer reviews",
    ],
    canonical: "https://sportclips.bot/sport-clips-reviews",
  },

  "sport-clips-kids-haircut": {
    title: "Sport Clips Kids Haircut — Age, Price & What to Expect",
    description:
      "Everything parents need to know about getting a kids haircut at Sport Clips. Age requirements, pricing, and tips for a smooth visit.",
    keywords: [
      "sport clips kids haircut",
      "sport clips kids cut price",
      "sport clips children haircut",
      "sport clips boys haircut",
      "sport clips haircut for kids",
    ],
    canonical: "https://sportclips.bot/sport-clips-kids-haircut",
  },

  "sport-clips-app": {
    title: "Sport Clips App — Check In, Find Locations & More",
    description:
      "How to use the Sport Clips app to check in online, manage your MVP Card, find locations, and get wait time alerts — iOS and Android guide.",
    keywords: [
      "sport clips app",
      "sport clips mobile app",
      "sport clips check in app",
      "sport clips mvp card app",
      "sport clips app download",
    ],
    canonical: "https://sportclips.bot/sport-clips-app",
  },

  "mens-haircut-chains-comparison": {
    title: "Best Men's Haircut Chains 2025 — Sport Clips, Great Clips & More",
    description:
      "Compare the top men's haircut chains: Sport Clips, Great Clips, Supercuts, Cost Cutters, and Fantastic Sams. Prices, wait times, and quality reviewed.",
    keywords: [
      "best mens haircut chain",
      "sport clips vs great clips",
      "cheap mens haircut near me",
      "men's haircut franchise comparison",
      "great clips supercuts sport clips",
    ],
    canonical: "https://sportclips.bot/mens-haircut-chains-comparison",
  },
};

// ─────────────────────────────────────────────────────────────
// Sitemap entries
// ─────────────────────────────────────────────────────────────
export type SitemapEntry = {
  url: string;
  lastmod?: string;
  changefreq:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
};

export const SITEMAP_ENTRIES: SitemapEntry[] = [
  { url: "/", changefreq: "daily", priority: 1.0 },
  { url: "/check-in", changefreq: "daily", priority: 0.9 },
  { url: "/mvp-experience", changefreq: "weekly", priority: 0.8 },
  { url: "/locations", changefreq: "daily", priority: 0.9 },
  { url: "/reviews", changefreq: "daily", priority: 0.8 },
  // Hidden SEO pages — in sitemap, not in nav
  {
    url: "/sport-clips-vs-supercuts",
    changefreq: "monthly",
    priority: 0.85,
  },
  { url: "/sport-clips-prices", changefreq: "weekly", priority: 0.85 },
  { url: "/sport-clips-hours", changefreq: "weekly", priority: 0.8 },
  { url: "/sport-clips-near-me", changefreq: "daily", priority: 0.9 },
  { url: "/sport-clips-reviews", changefreq: "daily", priority: 0.8 },
  { url: "/sport-clips-kids-haircut", changefreq: "monthly", priority: 0.75 },
  { url: "/sport-clips-app", changefreq: "monthly", priority: 0.75 },
  {
    url: "/mens-haircut-chains-comparison",
    changefreq: "monthly",
    priority: 0.8,
  },
];
