"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/ride-utils";

export interface TripRouteProgressProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
  stops: readonly string[];
  /** Index of the stop the trip is heading to. Earlier stops are done. */
  currentIndex: number;
}

/** A route as a list of stops. Each stop says Done, Next stop or Upcoming in words. */
const TripRouteProgress = React.forwardRef<HTMLOListElement, TripRouteProgressProps>(({ stops, currentIndex, className, ...props }, ref) => {
  const cur = clamp(currentIndex, 0, Math.max(stops.length - 1, 0));
  return (
    <ol ref={ref} aria-label="Trip route" className={cn("m-0 w-full max-w-[380px] list-none p-0", className)} {...props}>
      {stops.map((s, i) => {
        const state = i < cur ? "Done" : i === cur ? "Next stop" : "Upcoming";
        return (
          <li key={`${i}-${s}`} aria-current={i === cur ? "step" : undefined} className="relative flex min-h-11 gap-3 pb-3 last:pb-0">
            <span aria-hidden="true" className="relative flex w-3 flex-col items-center">
              <span className={cn("mt-1.5 size-3 shrink-0 rounded-full border-2", i < cur ? "border-primary bg-primary" : i === cur ? "border-primary bg-background" : "border-border bg-background")} />
              {i < stops.length - 1 ? <span className={cn("w-0.5 flex-1", i < cur ? "bg-primary" : "bg-border")} /> : null}
            </span>
            <span className="text-sm"><span className={cn("block", i === cur && "font-semibold")}>{s}</span><span className="text-xs text-muted-foreground">{state}</span></span>
          </li>
        );
      })}
    </ol>
  );
});
TripRouteProgress.displayName = "TripRouteProgress";

export { TripRouteProgress };
