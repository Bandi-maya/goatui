"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How full the listing calendar is this month. */
export interface OccupancyRateTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  monthLabel?: string;
  bookedNights?: number;
  totalNights?: number;
  deltaLabel?: string;
}

export const OccupancyRateTile = React.forwardRef<HTMLDivElement, OccupancyRateTileProps>(
  function OccupancyRateTile(
    {
      className,
      monthLabel = "December",
      bookedNights = 21,
      totalNights = 31,
      deltaLabel = "up 4 nights from November",
      ...props
    },
    ref
  ) {
    const pct = totalNights > 0 ? Math.round((bookedNights / totalNights) * 100) : 0;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Occupancy, {monthLabel}</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{pct}%</p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Occupancy ${pct} percent`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs tabular-nums text-muted-foreground">
          {bookedNights} of {totalNights} nights booked, {deltaLabel}.
        </p>
      </div>
    );
  }
);

export default OccupancyRateTile;
