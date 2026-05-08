import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock, Tag, Trophy, Star } from "lucide-react";
import heroChair from "@/public/hero.jpeg";

const stats = [
  { v: "1,860+", l: "Stores tracked" },
  { v: "4.3 / 5", l: "Avg. fan score" },
  { v: "19m", l: "Median wait" },
  { v: "$28", l: "MVP visit price" },
];

const tiles = [
  {
    to: "/locator",
    code: "01",
    title: "Locator",
    desc: "Pinpoint every Sport Clips on the map. Filter by wait time, services, late hours.",
    icon: MapPin,
  },
  {
    to: "/check-in",
    code: "02",
    title: "Online Check-In",
    desc: "Skip the bench. Reserve your chair before you leave the driveway.",
    icon: Clock,
  },
  {
    to: "/pricing",
    code: "03",
    title: "Price Battle",
    desc: "Sport Clips vs. Supercuts — line by line, market by market.",
    icon: Tag,
  },
  {
    to: "/mvp",
    code: "04",
    title: "The MVP Experience",
    desc: "Hot steamed towel, massaging shampoo, neck & shoulder treatment. Decoded.",
    icon: Trophy,
  },
  {
    to: "/reviews",
    code: "05",
    title: "Review Aggregator",
    desc: "Google, Yelp, Reddit — one honest signal, no astro-turf.",
    icon: Star,
  },
];

const tickerItems = [
  "MVP HAIRCUT — $28",
  "VARSITY — $24",
  "TRIPLE PLAY — $36",
  "WALK-INS WELCOME",
  "OPEN LATE 9PM",
  "CHECK IN, CHILL OUT",
  "ONE PRICE. ONE LEVEL. ALL FAN.",
];

const manifestoStats = [
  ["100%", "fan-built"],
  ["0", "ads served"],
  ["24/7", "intel refresh"],
  ["1", "reason — the cut"],
] as const;

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border noise">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <Image
          src={heroChair}
          alt=""
          fill
          className="object-cover opacity-40 mix-blend-luminosity"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {/* Floating side rail */}
        <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col gap-3 mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="rotate-180" style={{ writingMode: "vertical-rl" }}>
            scroll · for · the · cut
          </span>
        </div>
        <div className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-end gap-3">
          <div className="w-px h-24 bg-border" />
          <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            est. 1995
          </span>
          <span className="display text-5xl text-primary leading-none">17</span>
          <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            jersey
          </span>
        </div>

        <div className="container relative pt-20 pb-32 lg:pt-28 lg:pb-40 text-center">
          <div className="flex items-center justify-center gap-3 mb-10 mono text-[10px] uppercase tracking-[0.3em]">
            <span className="px-2 py-1 border border-primary text-primary">
              independent intel
            </span>
            <span className="text-muted-foreground">file no. 0026/05</span>
            <span className="hidden sm:inline text-muted-foreground">
              — for fans of the cut
            </span>
          </div>

          {/* Decorative side marks */}
          <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3 mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span className="w-px h-16 bg-border" />
            <span style={{ writingMode: "vertical-rl" }} className="rotate-180">
              est · 1995
            </span>
            <span className="w-px h-16 bg-border" />
          </div>
          <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
            <span className="w-px h-16 bg-border" />
            <span className="display text-5xl text-primary leading-none">
              17
            </span>
            <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              jersey
            </span>
            <span className="w-px h-16 bg-border" />
          </div>

          <h1 className="display leading-[0.82] text-[18vw] sm:text-[14vw] lg:text-[11rem] xl:text-[13rem] mx-auto">
            <span className="block">THE</span>
            <span className="block">
              <span className="text-stroke-primary">CHAMP</span>
              <span className="text-primary">ION'S</span>
            </span>
            <span className="block">CHAIR.</span>
          </h1>

          <p className="mt-10 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            An obsessive, fan-built dashboard for everything Sport Clips. Find a
            store, skip the wait, compare prices, decode the MVP — without the
            marketing fog.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center max-w-2xl mx-auto">
            <Link
              href="/locator"
              className="group flex-1 flex items-center justify-between px-5 py-4 bg-primary text-primary-foreground hover:bg-primary-glow transition-colors"
            >
              <span className="display text-2xl tracking-wider">
                FIND THE NEAREST CHAIR
              </span>
              <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 transition-transform" />
            </Link>
            <Link
              href="/check-in"
              className="group flex-1 flex items-center justify-between px-5 py-4 border border-border hover:border-foreground transition-colors"
            >
              <span className="display text-2xl tracking-wider">
                CHECK IN ONLINE
              </span>
              <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 transition-transform" />
            </Link>
          </div>

          <div className="mt-6 mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            // no app needed · no email · just intel
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="relative border-t border-border bg-background/80 backdrop-blur">
          <div className="container grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {stats.map((s) => (
              <div key={s.l} className="py-6 px-4 first:pl-0">
                <div className="display text-4xl md:text-5xl">{s.v}</div>
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-border bg-primary text-primary-foreground py-3">
        <div className="ticker flex gap-12 whitespace-nowrap display text-2xl tracking-wider">
          {Array.from({ length: 2 }).map((_, j) => (
            <div key={j} className="flex gap-12 shrink-0">
              {tickerItems.map((t, i) => (
                <span key={i} className="flex items-center gap-12">
                  <span>{t}</span>
                  <span className="w-2 h-2 rounded-full bg-primary-foreground/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* MISSION CONTROL TILES */}
      <section className="container py-24">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-3 mono text-[10px] uppercase tracking-[0.3em] text-primary">
            / mission control
          </div>
          <h2 className="lg:col-span-9 display text-5xl md:text-7xl leading-[0.9]">
            Five surfaces. <span className="text-stroke">One stadium.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {tiles.map((t, idx) => (
            <Link
              key={t.to}
              href={t.to}
              className={`group relative bg-card hover:bg-secondary p-8 min-h-[280px] flex flex-col justify-between transition-all ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  file_{t.code}
                </div>
                <t.icon
                  className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
                  strokeWidth={1.4}
                />
              </div>
              <div>
                <div className="display text-5xl md:text-6xl leading-[0.9] mb-3 group-hover:text-primary transition-colors">
                  {t.title}
                </div>
                <p className="text-muted-foreground text-sm max-w-md">
                  {t.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 mono text-[10px] uppercase tracking-[0.3em]">
                  <span>open file</span>
                  <span className="block w-8 h-px bg-foreground group-hover:w-16 transition-all" />
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                </div>
              </div>
              <div className="absolute top-0 left-0 right-0 h-px barber-stripe opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </section>

      {/* THE FAN MANIFESTO */}
      <section className="border-y border-border bg-card/40 noise relative">
        <div className="container py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary mb-6">
              / the fan manifesto
            </div>
            <p className="display text-3xl md:text-5xl leading-[1.05]">
              We weren't paid to build this. We just got tired of{" "}
              <span className="text-primary">circling the parking lot</span>,
              hunting for a coupon, and guessing whether the wait was 15 or 50.
            </p>
            <p className="mt-8 text-muted-foreground max-w-xl">
              SPORTCLIPS.BOT pulls public store data, real check-in queues,
              competitor pricing, and review signal into one quiet, dark room.
              No popups. No newsletter. No fluff. Just the cut.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-border">
            {manifestoStats.map(([v, l]) => (
              <div key={l} className="bg-background p-8">
                <div className="display text-5xl text-primary">{v}</div>
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-2">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
