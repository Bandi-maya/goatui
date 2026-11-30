"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface StatTickerItem {
  value: number;
  label: string;
  delta?: string;
}

function fmtStat(target: number, v: number) {
  return target % 1 !== 0 ? v.toFixed(2).replace(/\.?0+$/, "") : Math.round(v).toLocaleString("en-US");
}

function StatTile({ s }: { s: StatTickerItem }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = React.useState(reduce ? s.value : 0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  React.useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(s.value);
      return;
    }
    const c = animate(0, s.value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setShown(v) });
    return () => c.stop();
  }, [inView, reduce, s.value]);
  return (
    <span ref={ref} className="mx-2 flex w-36 shrink-0 flex-col gap-0.5 rounded-md border border-border bg-card px-4 py-3 shadow-sm">
      <span className="text-xl font-bold tabular-nums text-foreground">{fmtStat(s.value, shown)}</span>
      <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{s.label}</span>
      {s.delta && <span className="text-[10px] font-semibold tabular-nums text-primary">{s.delta}</span>}
    </span>
  );
}

export interface StatTickerMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  stats: readonly StatTickerItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Stat tiles looping by; the numbers count up as they scroll into view. */
const StatTickerMarquee = React.forwardRef<HTMLElement, StatTickerMarqueeProps>(
  ({ stats, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <div className="rounded-md border border-border bg-muted/40 py-2">
        <MarqueeTrack speed={speed} fade className="py-1">
          {stats.map((s) => (
            <StatTile key={s.label} s={s} />
          ))}
        </MarqueeTrack>
      </div>
    </section>
  )
);
StatTickerMarquee.displayName = "StatTickerMarquee";

export { StatTickerMarquee };
