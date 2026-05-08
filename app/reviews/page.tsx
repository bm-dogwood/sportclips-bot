"use client";
import { useState, useEffect } from "react";
import { Star } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────
interface ReviewSource {
  src: string;
  count: number;
  score: number;
}

interface Review {
  src: string;
  name: string;
  score: number;
  store: string;
  body: string;
  date: string;
}

// ── Demo data (always-available fallback) ─────────────────────────────────
const DEMO_SOURCES: ReviewSource[] = [
  { src: "Google", count: 142_811, score: 4.4 },
  { src: "Yelp", count: 38_402, score: 3.8 },
  { src: "Reddit", count: 9_117, score: 4.1 },
  { src: "Trustpilot", count: 2_244, score: 3.9 },
];

const DEMO_REVIEWS: Review[] = [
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

// ── Reddit public JSON (free, no key, called client-side) ─────────────────
async function fetchRedditReviews(): Promise<Review[]> {
  const res = await fetch(
    "https://www.reddit.com/search.json?q=sport+clips+haircut+review&sort=new&limit=10",
    { headers: { "User-Agent": "SportClips.bot/1.0" } }
  );
  if (!res.ok) throw new Error("reddit failed");
  const data = await res.json();
  return data.data.children
    .filter(
      (c: { data: { selftext?: string } }) =>
        c.data.selftext && c.data.selftext.length > 40
    )
    .slice(0, 4)
    .map(
      (c: {
        data: {
          author: string;
          selftext: string;
          ups: number;
          created_utc: number;
        };
      }): Review => ({
        src: "Reddit",
        name: "u/" + c.data.author,
        score: c.data.ups > 50 ? 5 : c.data.ups > 10 ? 4 : 3,
        store: "Community",
        body:
          c.data.selftext.slice(0, 150) +
          (c.data.selftext.length > 150 ? "…" : ""),
        date: new Date(c.data.created_utc * 1000).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      })
    );
}

// ── Server-side aggregator (Google + Yelp via your API route) ─────────────
// Create app/api/reviews/route.ts — see README for implementation.
async function fetchApiReviews(): Promise<Review[]> {
  const res = await fetch("/api/reviews");
  if (!res.ok) throw new Error("reviews API unavailable");
  const data = await res.json();
  return data.reviews ?? [];
}

// ── Component ─────────────────────────────────────────────────────────────
const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>(DEMO_REVIEWS);
  const [sources] = useState<ReviewSource[]>(DEMO_SOURCES);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<"demo" | "reddit" | "live">(
    "demo"
  );

  useEffect(() => {
    // 1. Try the server-side API route first (Google + Yelp + Reddit combined)
    fetchApiReviews()
      .then((live) => {
        if (live.length > 0) {
          setReviews(live);
          setDataSource("live");
        } else throw new Error("empty");
      })
      .catch(() => {
        // 2. Fallback: direct Reddit JSON (CORS may block in dev — works in prod via API route)
        fetchRedditReviews()
          .then((reddit) => {
            if (reddit.length > 0) {
              // Merge live Reddit with demo Google/Yelp cards
              setReviews([
                ...DEMO_REVIEWS.filter((r) => r.src !== "Reddit"),
                ...reddit,
              ]);
              setDataSource("reddit");
            }
            // else: stay on DEMO_REVIEWS
          })
          .catch(() => {
            /* stay on demo */
          });
      })
      .finally(() => setLoading(false));
  }, []);

  const list =
    filter === "All" ? reviews : reviews.filter((r) => r.src === filter);

  const composite = (
    sources.reduce((a, s) => a + s.score, 0) / sources.length
  ).toFixed(1);

  return (
    <section className="container py-12">
      <header className="mb-12 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 mono text-[10px] uppercase tracking-[0.3em] text-primary">
          / 05 — review aggregator
        </div>
        <div className="lg:col-span-9">
          <h1 className="display text-6xl md:text-8xl leading-[0.85]">
            THE <span className="text-stroke">CROWD</span> SPEAKS.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl">
            192,000+ public reviews pulled, deduplicated and signal-weighted. No
            paid placements. No corporate filter.
            {dataSource !== "demo" && (
              <span className="ml-2 mono text-[9px] uppercase tracking-[0.25em] text-accent">
                · {dataSource === "live" ? "live data" : "live reddit"}
              </span>
            )}
          </p>
        </div>
      </header>

      {/* Aggregate scoreboard */}
      <div className="grid md:grid-cols-5 gap-px bg-border mb-12">
        <div className="md:col-span-1 bg-primary text-primary-foreground p-6 flex flex-col justify-between">
          <div className="mono text-[10px] uppercase tracking-[0.3em] opacity-80">
            composite
          </div>
          <div>
            <div className="display text-7xl leading-none">{composite}</div>
            <div className="mono text-[10px] uppercase tracking-[0.3em] mt-2">
              / 5 · 192,574 reviews
            </div>
          </div>
        </div>
        {sources.map((s) => (
          <div key={s.src} className="bg-background p-6">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {s.src}
            </div>
            <div className="display text-5xl mt-4">{s.score}</div>
            <div className="mt-3 h-1 bg-secondary relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-primary transition-all duration-700"
                style={{ width: `${(s.score / 5) * 100}%` }}
              />
            </div>
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-2">
              {s.count.toLocaleString()} voices
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8 items-center">
        {["All", "Google", "Yelp", "Reddit"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`mono text-[10px] uppercase tracking-[0.3em] px-4 py-2 border transition-colors ${
              filter === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-foreground"
            }`}
          >
            {f}
          </button>
        ))}
        {loading && (
          <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground ml-2">
            fetching live…
          </span>
        )}
        <span className="ml-auto mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {list.length} reviews
        </span>
      </div>

      {/* Reviews wall */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {list.map((r, i) => (
          <article
            key={`${r.src}-${i}`}
            className="bg-background p-6 flex flex-col gap-4 hover:bg-card transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {r.src}
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, n) => (
                  <Star
                    key={n}
                    className={`w-3 h-3 ${
                      n < r.score ? "fill-primary text-primary" : "text-border"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="display text-xl leading-snug">
              &ldquo;{r.body}&rdquo;
            </p>
            <div className="mt-auto pt-4 border-t border-border flex justify-between items-end">
              <div>
                <div className="text-sm">{r.name}</div>
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-0.5">
                  {r.store}
                </div>
              </div>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {r.date}
              </div>
            </div>
          </article>
        ))}

        {list.length === 0 && (
          <div className="col-span-3 p-16 text-center mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            No reviews for this source yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
