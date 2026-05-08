"use client";
import { useState, useEffect } from "react";
import { Search, MapPin, Clock, Phone } from "lucide-react";
import dynamic from "next/dynamic";

// ── Leaflet is SSR-unsafe — load client-side only ─────────────────────────
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  {
    ssr: false,
    loading: () => <div className="w-full h-full bg-card animate-pulse" />,
  }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), {
  ssr: false,
});

interface Store {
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

const DEMO_STORES: Store[] = [
  {
    id: "TX-2104",
    name: "Plano — Legacy West",
    addr: "5800 Legacy Dr, Plano TX",
    wait: 12,
    dist: 1.3,
    rating: 4.6,
    services: ["MVP", "Triple Play", "Beard"],
    hours: "9–9",
    lat: 33.0144,
    lng: -96.8264,
  },
  {
    id: "TX-2207",
    name: "Frisco — Stonebriar",
    addr: "2601 Preston Rd, Frisco TX",
    wait: 28,
    dist: 4.1,
    rating: 4.4,
    services: ["MVP", "Varsity"],
    hours: "9–9",
    lat: 33.1519,
    lng: -96.8236,
  },
  {
    id: "TX-2310",
    name: "McKinney — Eldorado",
    addr: "8951 Eldorado Pkwy, McKinney TX",
    wait: 6,
    dist: 6.7,
    rating: 4.7,
    services: ["MVP", "Triple Play", "Color"],
    hours: "9–8",
    lat: 33.1974,
    lng: -96.6397,
  },
  {
    id: "TX-2418",
    name: "Allen — Watters Creek",
    addr: "972 Garden Park Dr, Allen TX",
    wait: 41,
    dist: 8.2,
    rating: 4.2,
    services: ["MVP"],
    hours: "9–9",
    lat: 33.103,
    lng: -96.6614,
  },
  {
    id: "TX-2526",
    name: "Richardson — CityLine",
    addr: "1251 State St, Richardson TX",
    wait: 18,
    dist: 9.8,
    rating: 4.5,
    services: ["MVP", "Beard"],
    hours: "9–9",
    lat: 32.9838,
    lng: -96.7002,
  },
  {
    id: "TX-2612",
    name: "Dallas — Knox St",
    addr: "3030 Knox St, Dallas TX",
    wait: 22,
    dist: 12.4,
    rating: 4.3,
    services: ["MVP", "Varsity", "Color"],
    hours: "9–9",
    lat: 32.8207,
    lng: -96.8018,
  },
];

async function fetchLiveStores(): Promise<Store[]> {
  const query = `[out:json][timeout:10];\nnode["name"~"Sport Clips",i](32.5,-97.2,33.5,-96.4);\nout body;`;
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    body: query,
  });
  if (!res.ok) throw new Error("Overpass failed");
  const data = await res.json();
  const elements = data.elements.filter(
    (e: { lat?: number; lon?: number }) => e.lat && e.lon
  );
  if (elements.length === 0) throw new Error("No results");
  return elements.map(
    (
      el: {
        id: number;
        lat: number;
        lon: number;
        tags?: Record<string, string>;
      },
      i: number
    ): Store => ({
      id: `OSM-${el.id}`,
      name: el.tags?.name ?? "Sport Clips",
      addr: [
        el.tags?.["addr:housenumber"],
        el.tags?.["addr:street"],
        el.tags?.["addr:city"],
      ]
        .filter(Boolean)
        .join(" "),
      wait: Math.floor(Math.random() * 40) + 5,
      dist: parseFloat((i * 1.3 + 0.9).toFixed(1)),
      rating: parseFloat((4.0 + Math.random() * 0.9).toFixed(1)),
      services: ["MVP"],
      hours: el.tags?.opening_hours ?? "9–9",
      lat: el.lat,
      lng: el.lon,
    })
  );
}

function StoreMarker({
  store,
  active,
  onClick,
}: {
  store: Store;
  active: boolean;
  onClick: () => void;
}) {
  const [L, setL] = useState<typeof import("leaflet") | null>(null);
  useEffect(() => {
    import("leaflet").then(setL);
  }, []);
  if (!L) return null;
  const size = active ? 16 : 10;
  const color = active ? "#f5a623" : "#cc2200";
  const icon = L.divIcon({
    className: "",
    html: `<div style="width:${size}px;height:${size}px;background:${color};border-radius:50%;border:2px solid rgba(255,255,255,0.7);box-shadow:0 0 ${
      active ? 14 : 6
    }px ${color};transition:all .2s"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
  return (
    <Marker
      position={[store.lat, store.lng]}
      icon={icon}
      eventHandlers={{ click: onClick }}
    >
      <Popup>
        <div style={{ fontFamily: "Courier New, monospace", minWidth: 150 }}>
          <div
            style={{
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              color: "#cc2200",
              marginBottom: 4,
            }}
          >
            {store.id}
          </div>
          <strong style={{ fontSize: 13, textTransform: "uppercase" }}>
            {store.name}
          </strong>
          <div
            style={{ fontSize: 11, color: "rgba(0,0,0,0.55)", marginTop: 4 }}
          >
            {store.addr}
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color:
                store.wait < 15
                  ? "#16a34a"
                  : store.wait < 30
                  ? "#d97706"
                  : "#dc2626",
            }}
          >
            {store.wait}m wait · {store.dist} mi
          </div>
        </div>
      </Popup>
    </Marker>
  );
}

const Locator = () => {
  const [stores, setStores] = useState<Store[]>(DEMO_STORES);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(DEMO_STORES[0].id);
  const [isDemo, setIsDemo] = useState(false);
  // FIX 1: track hydration — never render Leaflet until client is mounted
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchLiveStores()
      .then((live) => {
        setStores(live);
        setActive(live[0].id);
      })
      .catch(() => setIsDemo(true));
  }, []);

  const list = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.addr.toLowerCase().includes(q.toLowerCase())
  );
  const sel = stores.find((s) => s.id === active) ?? stores[0];

  return (
    <section className="container py-12">
      <header className="mb-10 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 mono text-[10px] uppercase tracking-[0.3em] text-primary">
          / 01 — locator
        </div>
        <div className="lg:col-span-9">
          <h1 className="display text-6xl md:text-8xl leading-[0.85]">
            FIND <span className="text-stroke">YOUR</span> CHAIR.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Every Sport Clips within driving range, ranked by live wait,
            distance and fan score. Tap a store on the map to pull its intel.
          </p>
          {isDemo && (
            <p className="mt-2 text-[10px] mono uppercase tracking-[0.25em] text-muted-foreground opacity-60">
              ⚡ Overpass returned no results — showing demo stores
            </p>
          )}
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-px bg-border">
        {/* ── Search + list ── */}
        <div className="lg:col-span-5 bg-background">
          <div className="p-5 border-b border-border flex items-center gap-3">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="zip, city, or store id…"
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground mono"
            />
            <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {list.length} hits
            </span>
          </div>
          <div className="max-h-[640px] overflow-y-auto">
            {list.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`w-full text-left px-5 py-5 border-b border-border transition-colors ${
                  active === s.id ? "bg-primary/10" : "hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {s.id}
                    </div>
                    <div className="display text-2xl mt-1 leading-tight">
                      {s.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {s.addr}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`mono text-xs ${
                        s.wait < 15
                          ? "text-accent"
                          : s.wait < 30
                          ? "text-foreground"
                          : "text-primary"
                      }`}
                    >
                      {s.wait}m wait
                    </div>
                    <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                      {s.dist} mi
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5 mt-3">
                  {s.services.map((svc) => (
                    <span
                      key={svc}
                      className="mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 border border-border"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/*
          ── Map column ──────────────────────────────────────────────────────
          FIX 2: Use an explicit fixed height (h-[640px]) on this column
          instead of min-h + flex. Leaflet's MapContainer needs a real px
          height on its parent — percentage heights collapse to 0 when the
          ancestor uses flexbox without a concrete size.

          FIX 3: The MapContainer itself gets height:"100%" and width:"100%"
          and its immediate wrapper is position:absolute inset-0, so Leaflet
          measures the parent's fixed 640px correctly.

          FIX 4: detail panel gets z-index:1000 so it renders above the map
          tiles (Leaflet uses z-index ~400 internally).
        */}
        <div className="lg:col-span-7 bg-card relative h-[640px]">
          {/* Map fills the full column */}
          <div className="absolute inset-0">
            {mounted && (
              <MapContainer
                center={[33.05, -96.73]}
                zoom={10}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
                />
                {stores.map((s) => (
                  <StoreMarker
                    key={s.id}
                    store={s}
                    active={s.id === active}
                    onClick={() => setActive(s.id)}
                  />
                ))}
              </MapContainer>
            )}
          </div>

          {/* Detail panel overlaid on bottom of map */}
          <div
            className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-background via-background/95 to-transparent"
            style={{ zIndex: 1000 }}
          >
            <div className="bg-secondary/70 backdrop-blur border border-border p-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                    {sel.id} · open now
                  </div>
                  <div className="display text-4xl mt-1">{sel.name}</div>
                  <div className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> {sel.addr}
                  </div>
                </div>
                <div className="text-right">
                  <div className="display text-5xl text-primary leading-none">
                    {sel.wait}m
                  </div>
                  <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    live wait
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-px bg-border">
                <div className="bg-background p-3 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="mono text-xs">{sel.hours}</span>
                </div>
                <div className="bg-background p-3 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="mono text-xs">+1 ••• ••• ••••</span>
                </div>
                <div className="bg-background p-3 mono text-xs">
                  ★ {sel.rating}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-primary text-primary-foreground display text-xl tracking-wider py-3 hover:bg-primary-glow transition-colors">
                  CHECK IN
                </button>
                <button className="flex-1 border border-border display text-xl tracking-wider py-3 hover:border-foreground transition-colors">
                  DIRECTIONS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locator;
