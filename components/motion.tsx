"use client";

import { useEffect, useRef, useState } from "react";

/* ────────────────────────────────────────────────────────────
   ScrollProgress — gradient top bar that fills as you scroll.
   ──────────────────────────────────────────────────────────── */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop || document.body.scrollTop;
      const max = h.scrollHeight - h.clientHeight || 1;
      setP((scrolled / max) * 100);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] pointer-events-none">
      <div
        className="h-full transition-[width] duration-150"
        style={{
          width: `${p}%`,
          background:
            "linear-gradient(90deg, var(--mint), #7ea6ff, var(--violet), var(--orange))",
          boxShadow:
            "0 0 8px rgba(78,195,212,0.65), 0 0 14px rgba(169,139,255,0.45)",
        }}
      />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   RevealOnScroll — fades child up when scrolled into view.
   ──────────────────────────────────────────────────────────── */
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
  amount = 0.12,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: amount, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [amount]);
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "in-view" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   AnimatedNumber — counts 0→target when in view.
   ──────────────────────────────────────────────────────────── */
export function AnimatedNumber({
  to,
  duration = 1600,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(to * eased);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);

  const formatted = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────
   LiveClock — ticking UTC time.
   ──────────────────────────────────────────────────────────── */
export function LiveClock({ className = "" }: { className?: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      const ss = String(d.getUTCSeconds()).padStart(2, "0");
      setT(`${hh}:${mm}:${ss} UTC`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className={className}>{t || "--:--:-- UTC"}</span>;
}

/* ────────────────────────────────────────────────────────────
   TickerMarquee — horizontal scrolling ticker.
   ──────────────────────────────────────────────────────────── */
export function TickerMarquee({
  items,
  duration = 55,
  className = "",
}: {
  items: React.ReactNode[];
  duration?: number;
  className?: string;
}) {
  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
        {[...Array(3)].flatMap((_, dup) =>
          items.map((node, i) => (
            <span key={`${dup}-${i}`}>{node}</span>
          ))
        )}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   AmbientPulses — scatters faint pulsing dots across a section.
   ──────────────────────────────────────────────────────────── */
export function AmbientPulses({ count = 8 }: { count?: number }) {
  // Pre-computed seeded positions for SSR-stable layout.
  const seeded = [
    { x: 8,  y: 12, d: 0 },
    { x: 22, y: 78, d: 0.6 },
    { x: 46, y: 22, d: 1.2 },
    { x: 62, y: 88, d: 0.3 },
    { x: 78, y: 14, d: 1.8 },
    { x: 88, y: 52, d: 0.9 },
    { x: 14, y: 46, d: 2.4 },
    { x: 36, y: 64, d: 1.5 },
    { x: 70, y: 32, d: 2.1 },
    { x: 94, y: 80, d: 0.45 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {seeded.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="float-pulse"
          style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${p.d}s` }}
        />
      ))}
    </div>
  );
}
