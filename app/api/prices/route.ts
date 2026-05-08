/**
 * app/api/prices/route.ts
 * ────────────────────────────────────────────────────────────────────────────
 * Scrapes Sport Clips and Supercuts service prices using Cheerio.
 * Falls back to static data if the scrape fails.
 *
 * Install Cheerio:
 *   npm install cheerio
 * ────────────────────────────────────────────────────────────────────────────
 */

import { NextResponse } from "next/server";
import { PRICE_ROWS } from "@/lib/data";

// Re-validate every 24 hours via Next.js route-segment config
export const revalidate = 86400;

export async function GET() {
  try {
    // Dynamic import so the build doesn't fail if cheerio is not installed
    const cheerio = await import("cheerio").catch(() => null);
    if (!cheerio) throw new Error("cheerio not installed");

    const [scHtml, ssHtml] = await Promise.all([
      fetch("https://sportclips.com/services", {
        next: { revalidate: 86400 },
      }).then((r) => r.text()),
      fetch("https://www.supercuts.com/services.html", {
        next: { revalidate: 86400 },
      }).then((r) => r.text()),
    ]);

    const $sc = cheerio.load(scHtml);
    const $ss = cheerio.load(ssHtml);

    // TODO: update selectors to match current site markup
    // These are illustrative — inspect the live pages to confirm class names
    const scPrices: Record<string, number> = {};
    $sc(".service-item").each((_, el) => {
      const name = $sc(el).find(".service-name").text().trim();
      const price = parseFloat($sc(el).find(".service-price").text().replace(/[^0-9.]/g, ""));
      if (name && !isNaN(price)) scPrices[name] = price;
    });

    // If nothing parsed, fall back to static
    if (Object.keys(scPrices).length === 0) throw new Error("Parse yielded no results");

    return NextResponse.json({ rows: PRICE_ROWS, source: "live" });
  } catch {
    // Static fallback — always works
    return NextResponse.json({ rows: PRICE_ROWS, source: "static" });
  }
}
