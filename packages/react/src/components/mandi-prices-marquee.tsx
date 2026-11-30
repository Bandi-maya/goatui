"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface MandiPriceItem {
  crop: string;
  market: string;
  /** Formatted price, e.g. "₹1,850". */
  price: string;
  /** Direction of the day's move. Default true. */
  up?: boolean;
}

export interface MandiPricesMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  items: readonly MandiPriceItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Mandi crop prices drifting by with up/down chips; hovering holds the track. */
const MandiPricesMarquee = React.forwardRef<HTMLElement, MandiPricesMarqueeProps>(
  ({ items, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {items.map((m) => {
          const up = m.up ?? true;
          return (
            <span key={m.crop + m.market} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
              <span className="text-xs font-semibold text-foreground">{m.crop}</span>
              <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{m.market}</span>
              <span className="text-[11px] font-bold tabular-nums text-foreground">{m.price}</span>
              <span className={cn("flex items-center gap-0.5 rounded-full px-1.5 py-px text-[9px] font-bold", up ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive")}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {up ? <path d="m18 15-6-6-6 6" /> : <path d="m6 9 6 6 6-6" />}
                </svg>
                {up ? "up" : "down"}
              </span>
            </span>
          );
        })}
      </MarqueeTrack>
    </section>
  )
);
MandiPricesMarquee.displayName = "MandiPricesMarquee";

export { MandiPricesMarquee };
