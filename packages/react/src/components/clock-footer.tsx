"use client";

import * as React from "react";
import { useMotionValueEvent, useSpring } from "framer-motion";
import { IconClock, useMotionOk } from "../lib/sections";
import { cn } from "../lib/utils";

export interface ClockZone {
  city: string;
  timeZone: string;
}

export interface ClockFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  heading?: string;
  zones?: ClockZone[];
  fine?: string;
}

function Hand({ deg, y1, y2, cls, kind }: { deg: number; y1: number; y2: number; cls: string; kind: "snap" | "tick" }) {
  const ok = useMotionOk();
  const acc = React.useRef(deg);
  const delta = ((deg - (acc.current % 360) + 540) % 360) - 180;
  acc.current += delta;
  const a = useSpring(acc.current, kind === "tick" ? { stiffness: 700, damping: 18, mass: 0.4 } : { stiffness: 380, damping: 30, mass: 0.8 });
  React.useEffect(() => {
    if (ok) a.set(acc.current);
    else a.jump(acc.current);
  }, [deg, ok, a]);
  const ref = React.useRef<SVGLineElement>(null);
  const apply = (v: number) => ref.current?.setAttribute("transform", `rotate(${v} 50 50)`);
  useMotionValueEvent(a, "change", apply);
  React.useEffect(() => {
    apply(a.get());
  });
  return <line ref={ref} x1="50" y1={y1} x2="50" y2={y2} className={cls} strokeLinecap="round" />;
}

function ClockFace({ city, tz, now }: { city: string; tz: string; now: Date | null }) {
  const p = React.useMemo(() => {
    if (!now) return { h: 0, m: 0, s: 0, txt: "--:--:--" };
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
    const g = (t: string) => Number(f.find((x) => x.type === t)?.value ?? 0);
    const h = g("hour") % 24;
    const m = g("minute");
    const s = g("second");
    const pad = (n: number) => String(n).padStart(2, "0");
    return { h, m, s, txt: `${pad(h)}:${pad(m)}:${pad(s)}` };
  }, [now, tz]);
  const hd = ((p.h % 12) + p.m / 60) * 30;
  const md = p.m * 6 + p.s / 10;
  const sd = p.s * 6;
  return (
    <div className="flex flex-col items-center gap-1" role="timer" aria-label={`${city} local time ${p.txt}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="h-24 w-24 sm:h-28 sm:w-28">
        <circle cx="50" cy="50" r="47" className="fill-card stroke-border" strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="50" y1="6" x2="50" y2={i % 3 === 0 ? 13 : 10} className="stroke-muted-foreground" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />
        ))}
        <Hand deg={hd} y1={50} y2={28} cls="stroke-foreground" kind="snap" />
        <Hand deg={md} y1={54} y2={14} cls="stroke-foreground" kind="snap" />
        <Hand deg={sd} y1={58} y2={10} cls="stroke-primary" kind="tick" />
        <circle cx="50" cy="50" r="3" className="fill-primary" />
      </svg>
      <b className="text-sm tabular-nums text-foreground">{p.txt}</b>
      <span className="text-xs text-muted-foreground">{city}</span>
    </div>
  );
}

/** World-clock footer: spring-driven analogue faces that follow your time zones. */
const ClockFooter = React.forwardRef<HTMLElement, ClockFooterProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, heading, zones = [], fine, ...props }, ref) => {
    const [now, setNow] = React.useState<Date | null>(null);
    React.useEffect(() => {
      setNow(new Date());
      const id = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(id);
    }, []);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {eyebrow && (
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              <IconClock size={14} />
              {eyebrow}
            </p>
          )}
          {heading && <h2 className="mt-2 text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
          <div className="mt-6 flex flex-wrap gap-6 sm:gap-10">
            {zones.map((z) => (
              <ClockFace key={z.timeZone} city={z.city} tz={z.timeZone} now={now} />
            ))}
          </div>
          {fine && <p className="mt-8 text-xs tabular-nums text-muted-foreground">{fine}</p>}
        </div>
      </section>
    );
  }
);
ClockFooter.displayName = "ClockFooter";

export { ClockFooter };
