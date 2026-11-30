"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface CafeMenuItem {
  name: string;
  /** Formatted price, e.g. "₹120". */
  price: string;
}

export interface CafeMenuMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  items: readonly CafeMenuItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Menu chips with dotted leaders and prices drifting by. */
const CafeMenuMarquee = React.forwardRef<HTMLElement, CafeMenuMarqueeProps>(
  ({ items, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {items.map((m) => (
          <span key={m.name} className="mx-2 flex items-baseline gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 shadow-sm sm:mx-2.5">
            <span className="text-xs font-semibold text-foreground">{m.name}</span>
            <span className="w-5 border-b border-dotted border-border" aria-hidden="true" />
            <span className="text-[11px] font-bold tabular-nums text-primary">{m.price}</span>
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
CafeMenuMarquee.displayName = "CafeMenuMarquee";

export { CafeMenuMarquee };
