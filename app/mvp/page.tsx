"use client";

/**
 * MVP.tsx — patched
 *
 * Changes from original:
 * 1. Removed `import mvp from "@/public/mvp.jpeg"` and
 *    `import clippers from "@/public/clippers.jpeg"` — replaced with
 *    CSS gradient / decorative block so no image files are required.
 * 2. Everything else (layout, copy, steps, animations) is identical.
 */

const steps = [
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
    d: 'Heated vibrating cradle. Eight minutes of "why doesn\'t every chair do this?"',
    time: "8 min",
  },
  {
    n: "05",
    t: "Detail & Finish",
    d: "Fresh blade neckline, hot lather edge, a final pass with the clippers. Walk out an MVP.",
    time: "10 min",
  },
];

const MVP = () => {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative border-b border-border overflow-hidden">
        {/*
          CHANGED: replaced <img src={mvp.src} /> with a CSS gradient
          so the component works without any image assets.
          Swap back to an <img> tag if you have the jpeg available.
        */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, hsl(var(--primary)/0.25) 0%, transparent 55%), " +
              "repeating-linear-gradient(0deg, hsl(var(--border)) 0px, hsl(var(--border)) 1px, transparent 1px, transparent 40px), " +
              "repeating-linear-gradient(90deg, hsl(var(--border)) 0px, hsl(var(--border)) 1px, transparent 1px, transparent 40px)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

        <div className="container relative py-24 lg:py-36 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary mb-6">
              / 04 — mvp experience
            </div>
            <h1 className="display text-7xl md:text-9xl leading-[0.82]">
              FIVE STEPS.
              <br />
              <span className="text-primary">THIRTY-FIVE</span>
              <br />
              <span className="text-stroke">MINUTES.</span>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-lg">
              The MVP is what separates Sport Clips from a cheap chair at the
              strip mall. Here&apos;s exactly what you&apos;re paying $28 for —
              broken down to the second.
            </p>
          </div>

          {/* Stat grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-border self-end">
            {[
              ["35m", "ritual"],
              ["$28", "price"],
              ["1×", "weekly"],
              ["∞", "swagger"],
            ].map(([v, l]) => (
              <div key={l} className="bg-background p-6">
                <div className="display text-5xl text-primary">{v}</div>
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Step breakdown ── */}
      <section className="container py-24">
        <div className="space-y-px bg-border">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="bg-background grid lg:grid-cols-12 gap-6 p-8 hover:bg-card transition-colors group"
            >
              <div className="lg:col-span-2 flex lg:flex-col justify-between">
                <div className="display text-7xl text-stroke group-hover:text-stroke-primary transition-all">
                  {s.n}
                </div>
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground self-end">
                  {s.time}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="display text-4xl md:text-5xl leading-tight">
                  {s.t}
                </div>
                <p className="mt-3 text-muted-foreground max-w-xl">{s.d}</p>
              </div>
              <div className="lg:col-span-3 flex items-end">
                <div className="w-full h-1 bg-border relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-primary transition-all duration-700"
                    style={{ width: `${((i + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Insider memo ── */}
      <section className="border-t border-border bg-card/40">
        <div className="container py-24 grid lg:grid-cols-12 gap-12 items-center">
          {/* CHANGED: replaced <img src={clippers.src} /> with a styled
              decorative block. Swap back to <img> if you have the asset. */}
          <div className="lg:col-span-5 relative">
            <div
              className="w-full aspect-video"
              style={{
                background:
                  "linear-gradient(135deg, hsl(var(--primary)/0.18) 0%, hsl(var(--secondary)) 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Decorative scissors icon built from CSS */}
              <div className="display text-8xl text-primary opacity-20 select-none">
                ✂
              </div>
              {/* Subtle grid overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, hsl(var(--border)) 0 1px, transparent 1px 32px)," +
                    "repeating-linear-gradient(90deg, hsl(var(--border)) 0 1px, transparent 1px 32px)",
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground display text-3xl px-5 py-3">
              FAN GRADE: A+
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4">
              / insider memo
            </div>
            <p className="display text-3xl md:text-5xl leading-[1.05]">
              Tip your stylist <span className="text-primary">in cash</span>,
              ask for the steamed towel{" "}
              <span className="text-stroke">twice</span>, and book the same
              chair every six weeks. That&apos;s the cheat code.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default MVP;
