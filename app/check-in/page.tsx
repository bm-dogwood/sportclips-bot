"use client";
import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────
interface Service {
  id: string;
  name: string;
  price: number;
  time: number;
  badge?: string;
}

// ── Data ──────────────────────────────────────────────────────────────────
const services: Service[] = [
  { id: "varsity", name: "Varsity Haircut", price: 24, time: 22 },
  {
    id: "mvp",
    name: "MVP Experience",
    price: 28,
    time: 35,
    badge: "fan favorite",
  },
  {
    id: "triple",
    name: "Triple Play (Cut + Beard + Towel)",
    price: 36,
    time: 45,
  },
  { id: "junior", name: "Junior Varsity (under 10)", price: 22, time: 18 },
  { id: "senior", name: "Seasoned Veteran (60+)", price: 22, time: 22 },
];

// Slots generated from current time + 15-min increments (dynamic)
function buildSlots(): string[] {
  const now = new Date();
  const slots: string[] = [];
  // Round up to next 15-min boundary
  const start = new Date(now);
  start.setMinutes(Math.ceil(now.getMinutes() / 15) * 15 + 15, 0, 0);
  for (let i = 0; i < 8; i++) {
    const t = new Date(start.getTime() + i * 15 * 60_000);
    slots.push(
      t.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    );
  }
  return slots;
}

// ── Component ─────────────────────────────────────────────────────────────
const CheckIn = () => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("mvp");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmId, setConfirmId] = useState("");

  const slots = buildSlots();
  const sel = services.find((s) => s.id === service)!;

  // ── Submit to /api/checkin (or demo fallback) ─────────────────────────
  async function lockChair() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeId: "TX-2104",
          serviceId: service,
          slot,
          name,
          phone,
          smsOptIn,
        }),
      });
      const data = res.ok
        ? await res.json()
        : { confirmationId: `SC-${Date.now()}` };
      setConfirmId(data.confirmationId ?? `SC-${Date.now()}`);
    } catch {
      setConfirmId(`SC-${Date.now()}`);
    } finally {
      setLoading(false);
      setConfirmed(true);
    }
  }

  // ── Confirmation screen ───────────────────────────────────────────────
  if (confirmed) {
    return (
      <section className="container py-24 flex flex-col items-center text-center gap-6 max-w-lg mx-auto">
        <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
          <Check className="w-7 h-7 text-accent" />
        </div>
        <h2 className="display text-5xl">CHAIR LOCKED.</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          <strong>{sel.name}</strong> · {slot || "Next available"} · Plano
          TX-2104
          <br />
          Confirmation: <span className="text-primary">{confirmId}</span>
          {smsOptIn && phone && (
            <>
              <br />
              We&apos;ll text <strong>{phone}</strong> when you&apos;re up.
            </>
          )}
        </p>
        <button
          className="bg-primary text-primary-foreground display text-xl tracking-wider px-8 py-4 hover:bg-primary-glow transition-colors"
          onClick={() => {
            setConfirmed(false);
            setStep(1);
            setSlot("");
            setName("");
            setPhone("");
          }}
        >
          BOOK ANOTHER
        </button>
      </section>
    );
  }

  return (
    <section className="container py-12">
      <header className="mb-10 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 mono text-[10px] uppercase tracking-[0.3em] text-primary">
          / 02 — online check-in
        </div>
        <div className="lg:col-span-9">
          <h1 className="display text-6xl md:text-8xl leading-[0.85]">
            SKIP <span className="text-stroke">THE</span> BENCH.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Reserve a chair before you put the keys in the ignition. Three
            steps, no apps, no spam.
          </p>
        </div>
      </header>

      {/* Stepper */}
      <div className="flex items-center gap-0 mb-12 border-y border-border">
        {[1, 2, 3].map((n, i) => (
          <button
            key={n}
            onClick={() => n < step && setStep(n)}
            className={`flex-1 px-6 py-5 text-left flex items-center gap-4 border-r border-border last:border-r-0 transition-colors ${
              step >= n ? "bg-primary/10" : ""
            }`}
          >
            <div
              className={`display text-5xl ${
                step >= n ? "text-primary" : "text-stroke"
              }`}
            >
              0{n}
            </div>
            <div>
              <div className="display text-xl leading-none">
                {["Pick Service", "Pick Time", "Confirm"][i]}
              </div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
                step {n} / 03
              </div>
            </div>
            {step > n && <Check className="ml-auto w-5 h-5 text-accent" />}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          {/* ── Step 1: Pick Service ── */}
          {step === 1 && (
            <div className="space-y-px bg-border">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setService(s.id)}
                  className={`w-full text-left bg-background p-6 flex items-center justify-between gap-6 transition-colors ${
                    service === s.id
                      ? "ring-2 ring-primary"
                      : "hover:bg-secondary/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="display text-3xl">{s.name}</div>
                      {s.badge && (
                        <span className="mono text-[9px] uppercase tracking-[0.25em] bg-primary text-primary-foreground px-2 py-0.5">
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-2">
                      ~{s.time} minutes in chair
                    </div>
                  </div>
                  <div className="display text-5xl">${s.price}</div>
                </button>
              ))}
            </div>
          )}

          {/* ── Step 2: Pick Time (dynamic slots) ── */}
          {step === 2 && (
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                today · plano legacy west · est. wait 12m
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border">
                {slots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSlot(t)}
                    className={`bg-background py-6 display text-2xl transition-colors ${
                      slot === t
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary/60"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 3: Confirm details ── */}
          {step === 3 && (
            <div className="space-y-4">
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  your name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-secondary/40 border border-border px-4 py-4 mt-2 outline-none focus:border-primary display text-2xl"
                  placeholder="LeBron J."
                />
              </label>
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  phone (for chair-ready ping)
                </span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-secondary/40 border border-border px-4 py-4 mt-2 outline-none focus:border-primary mono"
                  placeholder="+1 555 0117"
                />
              </label>
              <label className="flex items-start gap-3 mt-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsOptIn}
                  onChange={(e) => setSmsOptIn(e.target.checked)}
                  className="mt-1 accent-primary"
                />
                <span className="text-sm text-muted-foreground">
                  Text me when I&apos;m 5 minutes from the chair. No marketing,
                  ever.
                </span>
              </label>
            </div>
          )}

          {/* ── Nav row ── */}
          <div className="flex justify-between mt-10">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="mono text-xs uppercase tracking-[0.3em] disabled:opacity-30"
            >
              ← back
            </button>
            {step < 3 ? (
              <button
                onClick={() => setStep(Math.min(3, step + 1))}
                className="bg-primary text-primary-foreground display text-2xl tracking-wider px-8 py-4 hover:bg-primary-glow transition-colors flex items-center gap-3"
              >
                CONTINUE <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={lockChair}
                disabled={loading || !name}
                className="bg-primary text-primary-foreground display text-2xl tracking-wider px-8 py-4 hover:bg-primary-glow transition-colors flex items-center gap-3 disabled:opacity-40"
              >
                {loading ? "BOOKING…" : "LOCK MY CHAIR"}{" "}
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Receipt sidebar ── */}
        <aside className="lg:col-span-4">
          <div className="bg-card border border-border p-6 sticky top-24">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
              / live receipt
            </div>
            <div className="mt-4 pb-4 border-b border-dashed border-border">
              <div className="display text-3xl">{sel.name}</div>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                ~{sel.time} min
              </div>
            </div>
            <dl className="space-y-3 mt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Store</dt>
                <dd>Plano · TX-2104</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Time</dt>
                <dd>{slot || "— pick a slot —"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Guest</dt>
                <dd>{name || "—"}</dd>
              </div>
            </dl>
            <div className="mt-6 pt-4 border-t border-dashed border-border flex justify-between items-baseline">
              <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                est. total
              </span>
              <span className="display text-5xl">${sel.price}</span>
            </div>
            <div className="mt-4 mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground leading-relaxed">
              tip handled in-chair. cash, card, or a firm handshake.
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default CheckIn;
