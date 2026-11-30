"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface WorldClockCity {
  city: string;
  /** IANA timezone, e.g. "Asia/Calcutta". */
  tz: string;
}

function cityTime(tz: string, now: Date) {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: tz,
      timeZoneName: "short",
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    return `${get("hour")}:${get("minute")} ${get("timeZoneName")}`;
  } catch {
    return "--:--";
  }
}

export interface WorldClockMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  cities: readonly WorldClockCity[];
  /** Milliseconds between clock refreshes. Default 20000. */
  refreshInterval?: number;
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Live city times on a drifting track; hovering holds it. */
const WorldClockMarquee = React.forwardRef<HTMLElement, WorldClockMarqueeProps>(
  ({ cities, refreshInterval = 20000, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [now, setNow] = React.useState(() => new Date());
    React.useEffect(() => {
      const id = setInterval(() => setNow(new Date()), refreshInterval);
      return () => clearInterval(id);
    }, [refreshInterval]);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
        <MarqueeTrack speed={speed} fade>
          {cities.map((c) => (
            <span key={c.city} className="mx-2 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 shadow-sm sm:mx-2.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-primary">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="text-xs font-semibold text-foreground">{c.city}</span>
              <span className="text-[11px] font-medium tabular-nums text-muted-foreground">{cityTime(c.tz, now)}</span>
            </span>
          ))}
        </MarqueeTrack>
      </section>
    );
  }
);
WorldClockMarquee.displayName = "WorldClockMarquee";

export { WorldClockMarquee };
