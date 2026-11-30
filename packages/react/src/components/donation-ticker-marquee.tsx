"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface DonationItem {
  name: string;
  /** Formatted amount, e.g. "₹500". */
  amount: string;
  /** Short recency label, e.g. "2m". */
  ago?: string;
}

export interface DonationTickerMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  donors: readonly DonationItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Latest supporters drifting by; hovering holds the track. */
const DonationTickerMarquee = React.forwardRef<HTMLElement, DonationTickerMarqueeProps>(
  ({ donors, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {donors.map((d) => (
          <span key={d.name + d.amount} className="mx-2 flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-2 pr-3 shadow-sm sm:mx-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z" />
              </svg>
            </span>
            <span className="text-xs font-semibold text-foreground">{d.name}</span>
            <span className="text-[11px] font-bold tabular-nums text-primary">{d.amount}</span>
            {d.ago && <span className="text-[10px] text-muted-foreground">{d.ago}</span>}
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
DonationTickerMarquee.displayName = "DonationTickerMarquee";

export { DonationTickerMarquee };
