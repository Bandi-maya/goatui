"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ItineraryStop {
  id: string;
  time: string;
  title: string;
  detail?: string;
}

export interface ItineraryDayTimelineProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** e.g. "Day 2 · Jaipur". */
  day: string;
  stops: ItineraryStop[];
}

/** Itinerary day timeline: a vertical rail of time-stamped stops. */
const ItineraryDayTimeline = React.forwardRef<HTMLElement, ItineraryDayTimelineProps>(
  ({ className, "aria-label": ariaLabel, day, stops, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
        <h2 className="text-sm font-semibold tracking-tight text-foreground">{day}</h2>
        <ol className="relative mt-4 space-y-4 border-l-2 border-border pl-5">
          {stops.map((s) => (
            <li key={s.id} className="relative">
              <span aria-hidden className="absolute -left-[27px] top-1 size-3 rounded-full border-2 border-background bg-primary" />
              <p className="text-xs font-medium tabular-nums text-muted-foreground">{s.time}</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">{s.title}</p>
              {s.detail && <p className="mt-0.5 text-xs text-muted-foreground">{s.detail}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
);
ItineraryDayTimeline.displayName = "ItineraryDayTimeline";

export { ItineraryDayTimeline };
