"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EtaArrivalBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Arrival time text, for example 18:42. Passed in. */
  arrival: string;
  /** Minutes left. */
  minutesLeft: number;
  /** Distance left text. */
  distanceLeft: string;
  /** Share of the trip done, 0 to 100. */
  progress: number;
  /** Delay in minutes against the first estimate. Zero or less means on time. */
  delayMinutes?: number;
  onEnd?: () => void;
}

/** A navigation bar at the foot of the map. Arrival time large, minutes and distance left, a progress line with a start and a flag end, a delay sentence in words, and an End button. */
const EtaArrivalBar = React.forwardRef<HTMLDivElement, EtaArrivalBarProps>(({ arrival, minutesLeft, distanceLeft, progress, delayMinutes = 0, onEnd, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <div className="min-w-0 flex-1 basis-24"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Arrive</p><p className="text-3xl font-semibold tabular-nums leading-tight text-foreground">{arrival}</p></div>
      <dl className="flex gap-4 text-right"><div><dt className="text-xs text-muted-foreground">Left</dt><dd className="text-sm font-semibold tabular-nums text-foreground">{minutesLeft} min</dd></div><div><dt className="text-xs text-muted-foreground">Distance</dt><dd className="text-sm font-semibold tabular-nums text-foreground">{distanceLeft}</dd></div></dl>
      {onEnd && <button type="button" onClick={onEnd} className="min-h-11 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">End</button>}
    </div>
    <div role="progressbar" aria-label="Trip progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="relative mt-2 h-2 rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} /></div>
    <p className="mt-1 text-xs font-semibold text-foreground">{delayMinutes > 0 && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{delayMinutes > 0 ? `${delayMinutes} min later than planned` : "On time"}</p>
  </div>
));
EtaArrivalBar.displayName = "EtaArrivalBar";

export { EtaArrivalBar };
