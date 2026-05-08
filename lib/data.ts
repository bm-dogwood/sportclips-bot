// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface Store {
  id: string;
  name: string;
  addr: string;
  wait: number;
  dist: number;
  rating: number;
  services: string[];
  hours: string;
  lat: number;
  lng: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  time: number;
  badge?: string;
}

export interface PriceRow {
  svc: string;
  sc: number;
  ss: number;
  w: "sportclips" | "supercuts";
  note?: string;
}

export interface MvpStep {
  n: string;
  t: string;
  d: string;
  time: string;
}

export interface ReviewSource {
  src: string;
  count: number;
  score: number;
}

export interface Review {
  src: string;
  name: string;
  score: number;
  store: string;
  body: string;
  date: string;
}

// ─── STORES (demo — replace with live scrape / API) ──────────────────────────

export const STORES: Store[] = [
  {
    id: "TX-2104",
    name: "Plano — Legacy West",
    addr: "5800 Legacy Dr, Plano TX 75024",
    wait: 12,
    dist: 1.3,
    rating: 4.6,
    services: ["MVP", "Triple Play", "Beard"],
    hours: "9 AM – 9 PM",
    lat: 33.0144,
    lng: -96.8264,
  },
  {
    id: "TX-2207",
    name: "Frisco — Stonebriar",
    addr: "2601 Preston Rd, Frisco TX 75034",
    wait: 28,
    dist: 4.1,
    rating: 4.4,
    services: ["MVP", "Varsity"],
    hours: "9 AM – 9 PM",
    lat: 33.1519,
    lng: -96.8236,
  },
  {
    id: "TX-2310",
    name: "McKinney — Eldorado",
    addr: "8951 Eldorado Pkwy, McKinney TX 75070",
    wait: 6,
    dist: 6.7,
    rating: 4.7,
    services: ["MVP", "Triple Play", "Color"],
    hours: "9 AM – 8 PM",
    lat: 33.1974,
    lng: -96.6397,
  },
  {
    id: "TX-2418",
    name: "Allen — Watters Creek",
    addr: "972 Garden Park Dr, Allen TX 75013",
    wait: 41,
    dist: 8.2,
    rating: 4.2,
    services: ["MVP"],
    hours: "9 AM – 9 PM",
    lat: 33.103,
    lng: -96.6614,
  },
  {
    id: "TX-2526",
    name: "Richardson — CityLine",
    addr: "1251 State St, Richardson TX 75082",
    wait: 18,
    dist: 9.8,
    rating: 4.5,
    services: ["MVP", "Beard"],
    hours: "9 AM – 9 PM",
    lat: 32.9838,
    lng: -96.7002,
  },
  {
    id: "TX-2612",
    name: "Dallas — Knox St",
    addr: "3030 Knox St, Dallas TX 75205",
    wait: 22,
    dist: 12.4,
    rating: 4.3,
    services: ["MVP", "Varsity", "Color"],
    hours: "9 AM – 9 PM",
    lat: 32.8207,
    lng: -96.8018,
  },
];

// ─── SERVICES ────────────────────────────────────────────────────────────────

export const SERVICES: Service[] = [
  { id: "varsity", name: "Varsity Haircut", price: 24, time: 22 },
  {
    id: "mvp",
    name: "MVP Experience",
    price: 28,
    time: 35,
    badge: "fan favorite",
  },
  { id: "triple", name: "Triple Play (Cut + Beard + Towel)", price: 36, time: 45 },
  { id: "junior", name: "Junior Varsity (under 10)", price: 22, time: 18 },
  { id: "senior", name: "Seasoned Veteran (60+)", price: 22, time: 22 },
];

export const SLOTS: string[] = [
  "3:15 PM",
  "3:45 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
];

// ─── PRICING ─────────────────────────────────────────────────────────────────

export const PRICE_ROWS: PriceRow[] = [
  { svc: "Standard Men's Cut", sc: 24, ss: 19, w: "supercuts" },
  {
    svc: "Signature Experience",
    sc: 28,
    ss: 23,
    w: "sportclips",
    note: "MVP vs. Hot Towel Refresh",
  },
  { svc: "Beard Trim Add-On", sc: 8, ss: 7, w: "supercuts" },
  { svc: "Kids Cut (under 10)", sc: 22, ss: 17, w: "supercuts" },
  { svc: "Senior Cut (60+)", sc: 22, ss: 17, w: "supercuts" },
  {
    svc: "Hot Steamed Towel",
    sc: 0,
    ss: 4,
    w: "sportclips",
    note: "included w/ MVP",
  },
  {
    svc: "Massaging Shampoo",
    sc: 0,
    ss: 6,
    w: "sportclips",
    note: "included w/ MVP",
  },
  { svc: "Sports on TV in chair", sc: 1, ss: 0, w: "sportclips" },
];

// ─── MVP STEPS ───────────────────────────────────────────────────────────────

export const MVP_STEPS: MvpStep[] = [
  {
    n: "01",
    t: "Precision Haircut",
    d: "Stylist pulls your file from the system, talks the cut, sets the guard. No two visits start the same.",
    time: "8 min",
  },
  {
    n: "02",
    t: "Hot Steamed Towel",
    d: "Wrapped over the face like a heavyweight between rounds. Pores open. Day disappears.",
    time: "3 min",
  },
  {
    n: "03",
    t: "Massaging Shampoo",
    d: "Cooling tea-tree lather, slow scalp work, double rinse. Most people forget what year it is.",
    time: "6 min",
  },
  {
    n: "04",
    t: "Neck & Shoulder Treatment",
    d: "Heated vibrating cradle. Eight minutes of \"why doesn't every chair do this?\"",
    time: "8 min",
  },
  {
    n: "05",
    t: "Detail & Finish",
    d: "Fresh blade neckline, hot lather edge, a final pass with the clippers. Walk out an MVP.",
    time: "10 min",
  },
];

// ─── REVIEWS ─────────────────────────────────────────────────────────────────

export const REVIEW_SOURCES: ReviewSource[] = [
  { src: "Google", count: 142_811, score: 4.4 },
  { src: "Yelp", count: 38_402, score: 3.8 },
  { src: "Reddit", count: 9_117, score: 4.1 },
  { src: "Trustpilot", count: 2_244, score: 3.9 },
];

export const REVIEWS: Review[] = [
  {
    src: "Google",
    name: "Marcus T.",
    score: 5,
    store: "Plano Legacy West",
    body: "Walked in for a cut, walked out asleep on my feet. The hot towel and shoulder massage are worth twice the price.",
    date: "3 days ago",
  },
  {
    src: "Reddit",
    name: "u/fadeking_94",
    score: 4,
    store: "McKinney Eldorado",
    body: "MVP is the move if you've had a long week. Standard cut is fine. Don't sleep on the beard add-on.",
    date: "1 week ago",
  },
  {
    src: "Yelp",
    name: "Dana R.",
    score: 2,
    store: "Allen Watters Creek",
    body: "Wait was way longer than the app said. Cut was clean once I got in the chair though.",
    date: "2 weeks ago",
  },
  {
    src: "Google",
    name: "Jaime P.",
    score: 5,
    store: "Frisco Stonebriar",
    body: "Bring my son here every 3 weeks. They keep his style on file so we never have to re-explain.",
    date: "2 weeks ago",
  },
  {
    src: "Yelp",
    name: "Reggie W.",
    score: 5,
    store: "Dallas Knox St",
    body: "Game on every TV. Cut on point. Felt like the locker room before kickoff.",
    date: "1 month ago",
  },
  {
    src: "Reddit",
    name: "u/balding_gracefully",
    score: 3,
    store: "Richardson CityLine",
    body: "Decent for a chain. Inconsistent stylist quality store-to-store. Find your person and stick.",
    date: "1 month ago",
  },
];
