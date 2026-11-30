"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface TempleDarshanItem {
  name: string;
  opens: string;
  closes: string;
  /** Short note, e.g. "Sunday prasadam". */
  special?: string;
}

export interface TempleDarshanMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  temples: readonly TempleDarshanItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Temple darshan timings drifting by; hovering holds the track. */
const TempleDarshanMarquee = React.forwardRef<HTMLElement, TempleDarshanMarqueeProps>(
  ({ temples, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {temples.map((t) => (
          <span key={t.name} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="text-xs font-semibold text-foreground">{t.name}</span>
            <span className="text-[10px] tabular-nums text-muted-foreground">
              {t.opens} - {t.closes}
            </span>
            {t.special && <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold text-foreground">{t.special}</span>}
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
TempleDarshanMarquee.displayName = "TempleDarshanMarquee";

export { TempleDarshanMarquee };
