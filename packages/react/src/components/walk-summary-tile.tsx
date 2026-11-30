"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkSummaryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  walksToday?: number;
  minutesToday?: number;
  distanceKm?: number;
  /** Daily goal, minutes. */
  goalMin?: number;
}

/** Walk tracker summary tile: today's walks vs the daily goal. */
export const WalkSummaryTile = React.forwardRef<HTMLDivElement, WalkSummaryTileProps>(function WalkSummaryTile(
  { className, petName = "Bruno", walksToday = 2, minutesToday = 45, distanceKm = 3.1, goalMin = 60, ...props }, ref
) {
  const pct = goalMin > 0 ? Math.min(100, Math.round((minutesToday / goalMin) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Walks · {petName}</p>
        <span className="text-xs tabular-nums text-muted-foreground">goal {goalMin}m</span>
      </div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
        {minutesToday}m <span className="text-sm font-normal text-muted-foreground">today</span>
      </p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={goalMin} aria-valuenow={minutesToday} aria-label={`${petName} walk goal: ${pct}%`} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", pct >= 100 ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">{walksToday} walks · {distanceKm} km</p>
    </div>
  );
});
