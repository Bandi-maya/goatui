"use client";

import * as React from "react";
import { useInView } from "framer-motion";
import { cn } from "../lib/utils";
import { useMotionOk } from "../lib/sections";

export interface StatsBandItem {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  /** Decimal places shown while counting and at rest. Default 0. */
  decimals?: number;
}

export interface StatsBandProps extends React.HTMLAttributes<HTMLElement> {
  "aria-label": string;
  items?: StatsBandItem[];
  /** Count-up duration in milliseconds. Default 1200. */
  duration?: number;
}

function CountUp({ item, start, duration }: { item: StatsBandItem; start: boolean; duration: number }) {
  const { value, prefix = "", suffix = "", decimals = 0 } = item;
  const motionOk = useMotionOk();
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    if (!start) return;
    if (!motionOk) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setDisplay(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value, duration, motionOk]);
  const finalText = `${prefix}${value.toFixed(decimals)}${suffix}`;
  return (
    <>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden>{`${prefix}${display.toFixed(decimals)}${suffix}`}</span>
    </>
  );
}

/** Bordered strip of stats whose numbers count up when scrolled into view. */
const StatsBand = React.forwardRef<HTMLElement, StatsBandProps>(
  ({ className, "aria-label": ariaLabel, items = [], duration = 1200, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    const inView = useInView(innerRef, { once: true, margin: "-40px" });
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-y border-border", className)} {...props}>
        <div
          ref={innerRef}
          className={cn(
            "mx-auto grid max-w-5xl grid-cols-1 px-4 sm:px-6",
            items.length === 2 && "grid-cols-2",
            items.length >= 3 && "grid-cols-2",
            items.length >= 4 && "lg:grid-cols-4",
            items.length === 3 && "lg:grid-cols-3"
          )}
        >
          {items.map((item) => (
            <div key={item.label} className="px-2 py-6 text-center sm:px-4 sm:py-8">
              <div className="text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">
                <CountUp item={item} start={inView} duration={duration} />
              </div>
              <div className="mt-1 text-xs leading-tight text-muted-foreground sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
);
StatsBand.displayName = "StatsBand";

export { StatsBand };
