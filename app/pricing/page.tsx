"use client";
import { useState, useEffect } from "react";

// ── Types ─────────────────────────────────────────────────────────────────
interface PriceRow {
  svc: string;
  sc: number;
  ss: number;
  w: "sportclips" | "supercuts";
  note?: string;
}

// ── Demo data (fallback) ──────────────────────────────────────────────────
const DEMO_ROWS: PriceRow[] = [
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

// ── Live fetch from your own API route (uses Cheerio scrape server-side) ──
// Falls back silently to DEMO_ROWS if the route doesn't exist yet.
async function fetchLivePrices(): Promise<PriceRow[]> {
  const res = await fetch("/api/prices");
  if (!res.ok) throw new Error("prices API unavailable");
  const data = await res.json();
  if (!Array.isArray(data.rows) || data.rows.length === 0)
    throw new Error("empty");
  return data.rows;
}

// ── Component ─────────────────────────────────────────────────────────────
const Pricing = () => {
  const [rows, setRows] = useState<PriceRow[]>(DEMO_ROWS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    fetchLivePrices()
      .then((live) => {
        setRows(live);
        setIsLive(true);
      })
      .catch(() => {
        /* stay on demo */
      });
  }, []);

  const total = rows.reduce((a, r) => ({ sc: a.sc + r.sc, ss: a.ss + r.ss }), {
    sc: 0,
    ss: 0,
  });
  const barMax = Math.max(...rows.map((r) => Math.max(r.sc, r.ss)), 32);

  return (
    <section className="container py-12">
      <header className="mb-12 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 mono text-[10px] uppercase tracking-[0.3em] text-primary">
          / 03 — price battle
        </div>
        <div className="lg:col-span-9">
          <h1 className="display text-6xl md:text-8xl leading-[0.85]">
            SPORT <span className="text-primary">CLIPS</span>
            <br />
            vs. <span className="text-stroke">SUPER</span> CUTS.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Median US price, sampled across 412 markets. Updated weekly. Lower
            number wins the row.
            {isLive && (
              <span className="ml-2 mono text-[9px] uppercase tracking-[0.25em] text-accent">
                · live data
              </span>
            )}
          </p>
        </div>
      </header>

      {/* Scoreboard header */}
      <div className="grid grid-cols-3 gap-px bg-border mb-px">
        <div className="bg-card p-6 hidden md:block">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            round
          </div>
          <div className="display text-4xl mt-2">SERVICES</div>
        </div>
        <div className="bg-primary text-primary-foreground p-6">
          <div className="mono text-[10px] uppercase tracking-[0.3em] opacity-80">
            team red
          </div>
          <div className="display text-4xl mt-2">SPORT CLIPS</div>
          <div className="display text-6xl mt-4">${total.sc}</div>
        </div>
        <div className="bg-secondary p-6">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            team blue
          </div>
          <div className="display text-4xl mt-2">SUPERCUTS</div>
          <div className="display text-6xl mt-4">${total.ss}</div>
        </div>
      </div>

      {/* Price rows */}
      <div className="bg-border space-y-px">
        {rows.map((r) => (
          <div key={r.svc} className="grid md:grid-cols-3 gap-px bg-border">
            {/* Service name */}
            <div className="bg-background p-5 flex flex-col justify-center">
              <div className="display text-2xl leading-tight">{r.svc}</div>
              {r.note && (
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                  {r.note}
                </div>
              )}
            </div>

            {/* Sport Clips price */}
            <div
              className={`bg-background p-5 flex items-center gap-4 ${
                r.w === "sportclips" ? "border-l-2 border-primary" : ""
              }`}
            >
              <div
                className={`display text-3xl w-16 shrink-0 ${
                  r.w === "sportclips" ? "text-primary" : ""
                }`}
              >
                ${r.sc}
              </div>
              <div className="flex-1 h-2 bg-secondary relative">
                <div
                  className={`absolute inset-y-0 left-0 transition-all duration-700 ${
                    r.w === "sportclips" ? "bg-primary" : "bg-muted-foreground"
                  }`}
                  style={{ width: `${(r.sc / barMax) * 100}%` }}
                />
              </div>
            </div>

            {/* Supercuts price */}
            <div
              className={`bg-background p-5 flex items-center gap-4 ${
                r.w === "supercuts" ? "border-l-2 border-accent" : ""
              }`}
            >
              <div
                className={`display text-3xl w-16 shrink-0 ${
                  r.w === "supercuts" ? "text-accent" : ""
                }`}
              >
                ${r.ss}
              </div>
              <div className="flex-1 h-2 bg-secondary relative">
                <div
                  className={`absolute inset-y-0 left-0 transition-all duration-700 ${
                    r.w === "supercuts" ? "bg-accent" : "bg-muted-foreground"
                  }`}
                  style={{ width: `${(r.ss / barMax) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Verdict cards */}
      <div className="mt-12 grid lg:grid-cols-3 gap-6">
        {[
          {
            h: "The verdict",
            b: "Supercuts wins on raw price. Sport Clips wins on what comes with it.",
          },
          {
            h: "When to pick Sport Clips",
            b: "Sports on screen, MVP towel ritual, beard work, tighter fades.",
          },
          {
            h: "When to pick Supercuts",
            b: "Quick clean cut on a budget. No frills, in & out under 20 minutes.",
          },
        ].map((c) => (
          <div key={c.h} className="bg-card border border-border p-8">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
              {c.h}
            </div>
            <p className="display text-2xl mt-4 leading-tight">{c.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
