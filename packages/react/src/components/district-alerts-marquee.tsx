"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface DistrictAlertItem {
  district: string;
  /** Alert level, e.g. "Heavy rain". */
  level: string;
  advice?: string;
  /** "info" renders primary, "warn" and "hot" render destructive. Default "info". */
  tone?: "info" | "warn" | "hot";
}

export interface DistrictAlertsMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  alerts: readonly DistrictAlertItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** District weather alerts drifting by; hovering holds the track. */
const DistrictAlertsMarquee = React.forwardRef<HTMLElement, DistrictAlertsMarqueeProps>(
  ({ alerts, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {alerts.map((a) => {
          const info = (a.tone ?? "info") === "info";
          return (
            <span key={a.district} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("shrink-0", info ? "text-primary" : "text-destructive")}>
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              <span className="text-xs font-semibold text-foreground">{a.district}</span>
              <span className={cn("rounded-full px-1.5 py-px text-[9px] font-bold", info ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive")}>{a.level}</span>
              {a.advice && <span className="text-[10px] text-muted-foreground">{a.advice}</span>}
            </span>
          );
        })}
      </MarqueeTrack>
    </section>
  )
);
DistrictAlertsMarquee.displayName = "DistrictAlertsMarquee";

export { DistrictAlertsMarquee };
