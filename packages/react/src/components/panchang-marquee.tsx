"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface PanchangEntry {
  day: string;
  tithi: string;
  star: string;
  /** Rahu kalam window, e.g. "7:30-9:00". */
  rahu: string;
}

export interface PanchangMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  entries: readonly PanchangEntry[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** The week's panchangam drifting by: day, tithi, star and rahu kalam. */
const PanchangMarquee = React.forwardRef<HTMLElement, PanchangMarqueeProps>(
  ({ entries, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {entries.map((p) => (
          <span key={p.day} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <span className="text-xs font-semibold text-foreground">{p.day}</span>
            <span className="text-[10px] text-muted-foreground">{p.tithi}</span>
            <span className="text-[10px] text-muted-foreground">{p.star}</span>
            <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold tabular-nums text-foreground">Rahu {p.rahu}</span>
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
PanchangMarquee.displayName = "PanchangMarquee";

export { PanchangMarquee };
