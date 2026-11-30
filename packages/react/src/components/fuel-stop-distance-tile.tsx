"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FuelStopDistanceTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Name of the next fuel stop. */
  stop: string;
  /** Distance to that stop in km. */
  distanceKm: number;
  /** Distance the tank can still cover in km. */
  rangeKm: number;
}

/** A fuel stop distance tile. A big distance, the stop name, the range left, a bar of the range used up to the stop and a state in words: Plenty of range, Fuel up here if you can (stop is past 80 percent of the range, warning) or Out of reach (destructive). */
const FuelStopDistanceTile = React.forwardRef<HTMLDivElement, FuelStopDistanceTileProps>(({ stop, distanceKm, rangeKm, className, ...props }, ref) => {
  const used = distanceKm / Math.max(1, rangeKm);
  const out = distanceKm > rangeKm, tight = !out && used > 0.8;
  const pct = Math.min(100, Math.round(used * 100));
  const word = out ? "Out of reach, plan another stop" : tight ? "Tight, fuel up here if you can" : "Plenty of range";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", out ? "border-destructive" : tight ? "border-warning" : "border-success", className)} {...props}>
      <p className="text-xs text-muted-foreground">Next fuel stop</p>
      <p className="break-words text-sm font-semibold text-foreground">{stop}</p>
      <p className="mt-1 text-4xl font-bold tabular-nums text-foreground">{distanceKm}<span className="ml-1 text-sm font-semibold">km</span></p>
      <div role="progressbar" aria-label="Range used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-3 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", out ? "bg-destructive" : tight ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs text-foreground">Range left {rangeKm} km</p>
      <p role="status" className="text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
FuelStopDistanceTile.displayName = "FuelStopDistanceTile";

export { FuelStopDistanceTile };
