"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface ArrivalItem {
  /** Service number, e.g. a train number. */
  no: string;
  from: string;
  time: string;
  /** Short status such as "On time" or "12m late". */
  status: string;
  /** On-time entries get the primary chip; anything else the accent chip. Default true when status is "On time". */
  onTime?: boolean;
}

export interface ArrivalsBoardMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  arrivals: readonly ArrivalItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Station arrivals drifting by; hovering holds the track. */
const ArrivalsBoardMarquee = React.forwardRef<HTMLElement, ArrivalsBoardMarqueeProps>(
  ({ arrivals, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {arrivals.map((a) => {
          const onTime = a.onTime ?? a.status === "On time";
          return (
            <span key={a.no} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
              <span className="font-mono text-[10px] font-bold text-primary">#{a.no}</span>
              <span className="text-xs font-semibold text-foreground">{a.from}</span>
              <span className="text-[11px] tabular-nums text-muted-foreground">{a.time}</span>
              <span className={cn("rounded-full px-1.5 py-px text-[9px] font-bold", onTime ? "bg-primary/10 text-primary" : "bg-accent text-foreground")}>{a.status}</span>
            </span>
          );
        })}
      </MarqueeTrack>
    </section>
  )
);
ArrivalsBoardMarquee.displayName = "ArrivalsBoardMarquee";

export { ArrivalsBoardMarquee };
