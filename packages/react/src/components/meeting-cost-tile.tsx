"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeetingCostTileProps extends React.HTMLAttributes<HTMLDivElement> {
  attendees?: number;
  /** Minutes. */
  duration?: number;
  /** Average hourly cost per attendee. */
  hourlyRate?: number;
  /** Currency symbol. */
  currency?: string;
}

/** Meeting cost estimator tile: attendees x duration x rate. */
export const MeetingCostTile = React.forwardRef<HTMLDivElement, MeetingCostTileProps>(function MeetingCostTile(
  { className, attendees = 6, duration = 30, hourlyRate = 75, currency = "$", ...props }, ref
) {
  const cost = (attendees * (duration / 60) * hourlyRate).toFixed(0);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Estimated meeting cost</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
        {currency}
        {cost}
      </p>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">
        {attendees} people · {duration} min · {currency}
        {hourlyRate}/h each
      </p>
    </div>
  );
});
