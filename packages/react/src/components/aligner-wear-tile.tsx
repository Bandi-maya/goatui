"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AlignerWearTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  hoursToday?: number;
  goalHours?: number;
  weeklyAverage?: number;
}

/** Aligner wear tile: hours worn today against the daily goal. */
export const AlignerWearTile = React.forwardRef<HTMLDivElement, AlignerWearTileProps>(function AlignerWearTile(
  { className, hoursToday = 18.5, goalHours = 22, weeklyAverage = 21.2, ...props }, ref
) {
  const pct = goalHours > 0 ? Math.min(100, Math.round((hoursToday / goalHours) * 100)) : 0;
  const onTrack = hoursToday >= goalHours - 1;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Aligner wear today</p>
        <p className="text-sm tabular-nums">
          <span className={cn("font-bold", onTrack ? "text-success" : "text-warning")}>{hoursToday}h</span>
          <span className="text-xs text-muted-foreground"> of {goalHours}h</span>
        </p>
      </div>
      <div
        className="mt-1.5 h-2 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={Math.round(hoursToday * 10)}
        aria-valuemin={0}
        aria-valuemax={goalHours * 10}
        aria-label={`Aligner wear: ${hoursToday} of ${goalHours} hours today`}
      >
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", onTrack ? "bg-success" : "bg-warning")} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">
        Weekly average <span className="font-medium text-foreground">{weeklyAverage}h</span> per day
      </p>
    </div>
  );
});
