/**
 * app/api/reviews/route.ts
 * ────────────────────────────────────────────────────────────────────────────
 * Aggregates reviews from multiple sources.
 *
 * FREE sources (no billing required):
 *   • Reddit JSON API — completely free, no key needed
 *   • Google Places "Basic Data" — free up to 28,500 calls/month
 *   • Yelp Fusion — free tier: 500 calls/day, no billing required
 *
 * Set these env vars in .env.local:
 *   GOOGLE_PLACES_KEY=your_key_here
 *   YELP_API_KEY=your_key_here
 *   SPORT_CLIPS_PLACE_ID=ChIJYc_...   (get from Google Places search)
 *   SPORT_CLIPS_YELP_ID=sport-clips-plano-2   (from yelp.com URL)
 * ────────────────────────────────────────────────────────────────────────────
 */

import { NextResponse } from "next/server";
import { REVIEWS, REVIEW_SOURCES } from "@/lib/data";

export const revalidate = 3600; // re-fetch hourly

interface ReviewPayload {
  src: string;
  name: string;
  score: number;
  store: string;
  body: string;
  date: string;
}

// ─── Reddit (free, no key) ────────────────────────────────────────────────────
async function fetchReddit(): Promise<ReviewPayload[]> {
  const res = await fetch(
    "https://www.reddit.com/search.json?q=sport+clips+haircut+review&sort=new&limit=10",
    { headers: { "User-Agent": "SportClips.bot/1.0 contact@yourdomain.com" } }
  );
  const data = await res.json();
  return data.data.children
    .filter(
      (c: { data: { selftext?: string } }) =>
        c.data.selftext && c.data.selftext.length > 30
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
      }): ReviewPayload => ({
        src: "Reddit",
        name: "u/" + c.data.author,
        score: c.data.ups > 50 ? 5 : c.data.ups > 10 ? 4 : 3,
        store: "Community",
        body: c.data.selftext.slice(0, 160),
        date: new Date(c.data.created_utc * 1000).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      })
    );
}

// ─── Google Places reviews ────────────────────────────────────────────────────
async function fetchGoogleReviews(): Promise<ReviewPayload[]> {
  const key = process.env.GOOGLE_PLACES_KEY;
  const placeId = process.env.SPORT_CLIPS_PLACE_ID;
  if (!key || !placeId) return [];

  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews,rating&key=${key}`;
  const res = await fetch(url);
  const data = await res.json();
  return (data.result?.reviews ?? []).map(
    (r: {
      author_name: string;
      rating: number;
      text: string;
      relative_time_description: string;
    }): ReviewPayload => ({
      src: "Google",
      name: r.author_name,
      score: r.rating,
      store: "Sport Clips",
      body: r.text.slice(0, 160),
      date: r.relative_time_description,
    })
  );
}

// ─── Yelp reviews ─────────────────────────────────────────────────────────────
async function fetchYelpReviews(): Promise<ReviewPayload[]> {
  const key = process.env.YELP_API_KEY;
  const bizId = process.env.SPORT_CLIPS_YELP_ID;
  if (!key || !bizId) return [];

  const res = await fetch(
    `https://api.yelp.com/v3/businesses/${bizId}/reviews?limit=5`,
    { headers: { Authorization: `Bearer ${key}` } }
  );
  const data = await res.json();
  return (data.reviews ?? []).map(
    (r: {
      user: { name: string };
      rating: number;
      text: string;
      time_created: string;
    }): ReviewPayload => ({
      src: "Yelp",
      name: r.user.name,
      score: r.rating,
      store: "Sport Clips",
      body: r.text.slice(0, 160),
      date: new Date(r.time_created).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    })
  );
}

// ─── Route handler ────────────────────────────────────────────────────────────
export async function GET() {
  try {
    const [reddit, google, yelp] = await Promise.allSettled([
      fetchReddit(),
      fetchGoogleReviews(),
      fetchYelpReviews(),
    ]);

    const live: ReviewPayload[] = [
      ...(reddit.status === "fulfilled" ? reddit.value : []),
      ...(google.status === "fulfilled" ? google.value : []),
      ...(yelp.status === "fulfilled" ? yelp.value : []),
    ];

    const reviews = live.length > 0 ? live : REVIEWS;
    const source = live.length > 0 ? "live" : "static";

    return NextResponse.json({ reviews, sources: REVIEW_SOURCES, source });
  } catch {
    return NextResponse.json({
      reviews: REVIEWS,
      sources: REVIEW_SOURCES,
      source: "static",
    });
  }
}
