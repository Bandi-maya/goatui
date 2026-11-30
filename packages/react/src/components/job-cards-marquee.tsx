"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface JobCardItem {
  role: string;
  company: string;
  location: string;
  /** Show a "New" badge. */
  fresh?: boolean;
}

export interface JobCardsMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  roles: readonly JobCardItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Open roles drifting on the track; hovering holds it. */
const JobCardsMarquee = React.forwardRef<HTMLElement, JobCardsMarqueeProps>(
  ({ roles, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {roles.map((r) => (
          <span key={r.role + r.company} className="mx-2 flex w-52 shrink-0 flex-col rounded-md border border-border bg-card p-3 shadow-sm sm:mx-2.5">
            <span className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-bold text-foreground">{r.role}</span>
              {r.fresh && (
                <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">New</span>
              )}
            </span>
            <span className="mt-1 text-[11px] text-muted-foreground">
              {r.company} · {r.location}
            </span>
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
JobCardsMarquee.displayName = "JobCardsMarquee";

export { JobCardsMarquee };
