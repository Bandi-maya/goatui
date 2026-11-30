"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface FuelPriceItem {
  city: string;
  /** Formatted petrol price, e.g. "₹102.86". */
  petrol: string;
  /** Formatted diesel price. */
  diesel: string;
  /** Day's move: "unchanged", "+₹0.12", "-₹0.08"... */
  move: string;
}

function moveTone(move: string) {
  if (move === "unchanged") return "bg-muted text-foreground";
  if (move.startsWith("+")) return "bg-destructive/10 text-destructive";
  return "bg-primary/10 text-primary";
}

export interface FuelPriceMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  cities: readonly FuelPriceItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Pump prices per litre by city, drifting by; hovering holds the track. */
const FuelPriceMarquee = React.forwardRef<HTMLElement, FuelPriceMarqueeProps>(
  ({ cities, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {cities.map((f) => (
          <span key={f.city} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
              <path d="M3 22h12" />
              <path d="M4 9h10" />
              <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
              <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5" />
            </svg>
            <span className="text-xs font-semibold text-foreground">{f.city}</span>
            <span className="text-[10px] tabular-nums text-muted-foreground">P {f.petrol}</span>
            <span className="text-[10px] tabular-nums text-muted-foreground">D {f.diesel}</span>
            <span className={cn("rounded-full px-1.5 py-px text-[9px] font-bold tabular-nums", moveTone(f.move))}>{f.move}</span>
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
FuelPriceMarquee.displayName = "FuelPriceMarquee";

export { FuelPriceMarquee };
