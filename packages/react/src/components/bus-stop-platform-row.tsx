"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface BusStopPlatformRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  stop?: string;
  bay?: string;
  walkMinutes?: number;
  departures?: number;
}

/** Bus stop platform row: a stop with its bay letter, walking time and how many buses leave soon. */
export const BusStopPlatformRow = React.forwardRef<HTMLDivElement, BusStopPlatformRowProps>(function BusStopPlatformRow(
  { className, stop = "Market Square", bay = "C", walkMinutes = 3, departures = 5, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-sm font-bold text-foreground" aria-label={`Bay ${bay}`}>{bay}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{stop}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{walkMinutes} min walk</p>
      </div>
      <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{departures} {departures === 1 ? "departure" : "departures"}</p>
    </div>
  );
});
