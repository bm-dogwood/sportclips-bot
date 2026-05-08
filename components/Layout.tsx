"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";

const nav = [
  { to: "/", label: "Home", code: "00" },
  { to: "/locator", label: "Locator", code: "01" },
  { to: "/check-in", label: "Check-In", code: "02" },
  { to: "/pricing", label: "Price Battle", code: "03" },
  { to: "/mvp", label: "MVP Experience", code: "04" },
  { to: "/reviews", label: "Reviews", code: "05" },
];

const footerColumns = [
  { h: "Surface", l: ["Locator", "Check-In", "Pricing", "MVP"] },
  { h: "Signal", l: ["Reviews", "Wait times", "Coupons", "Stylist tips"] },
  { h: "Desk", l: ["About", "Press", "Contact", "API"] },
] as const;

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const pathname = usePathname();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top status bar */}
      <div className="border-b border-border bg-secondary/40 mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <div className="container flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="relative inline-block w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
              live · sportclips.bot
            </span>
            <span className="hidden md:inline">channel 0117 / mvp signal</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">
              {time.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "2-digit",
              })}
            </span>
            <span className="text-foreground">
              {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 overflow-hidden rounded-sm border border-border">
              <div className="absolute inset-0 barber-stripe opacity-90 group-hover:animate-spin-slow" />
              <div className="absolute inset-0 bg-background/20" />
            </div>
            <div className="leading-none">
              <div className="display text-2xl tracking-wider">
                SPORTCLIPS<span className="text-primary">.BOT</span>
              </div>
              <div className="mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                locator · intel · check-in
              </div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const active = isActive(n.to);
              return (
                <Link
                  key={n.to}
                  href={n.to}
                  className={`relative px-3 py-2 text-xs uppercase tracking-[0.2em] mono transition-colors ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="text-primary mr-1.5">{n.code}</span>
                  {n.label}
                  {active && (
                    <span className="absolute inset-x-2 -bottom-0.5 h-px bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>
          <button className="lg:hidden mono text-xs uppercase border border-border px-3 py-2">
            Menu
          </button>
        </div>
        <div className="h-px barber-stripe opacity-60" />
      </header>

      {/* Page key indicator */}
      <div className="border-b border-border bg-card/30">
        <div className="container flex items-center justify-between py-2 mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>
            route <span className="text-foreground">{pathname}</span>
          </span>
          <span className="hidden md:inline">scroll → reveal intel</span>
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border mt-24">
        <div className="container py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="display text-3xl">
              SPORTCLIPS<span className="text-primary">.BOT</span>
            </div>
            <p className="mono text-xs text-muted-foreground mt-2 leading-relaxed">
              Independent intel desk. Not affiliated with Sport Clips Haircuts®
              — we just love the game.
            </p>
          </div>
          {footerColumns.map((c) => (
            <div key={c.h}>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {c.h}
              </div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {c.l.map((i) => (
                  <li
                    key={i}
                    className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="h-1 barber-stripe" />
        <div className="container py-4 mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground flex justify-between">
          <span>
            © 2026 SPORTCLIPS.BOT — built for the bench warmers and starters
            alike.
          </span>
          <span>v1.07.26</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
