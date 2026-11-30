"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WarrantyMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  coverage?: string;
  /** Start and end, ISO or display. */
  startDate?: string;
  endDate?: string;
  /** 0-100 of the coverage period already used. */
  usedPct?: number;
  remainingKm?: number;
}

/** Warranty coverage meter: elapsed coverage with remaining distance. */
export const WarrantyMeter = React.forwardRef<HTMLDivElement, WarrantyMeterProps>(function WarrantyMeter(
  { className, coverage = "Extended warranty", startDate = "Jan 2024", endDate = "Jan 2027", usedPct = 62, remainingKm = 24000, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{coverage}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{usedPct}% used</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={usedPct}
        aria-label={`${coverage}: ${usedPct}% of coverage period used`}
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", usedPct >= 90 ? "bg-destructive" : usedPct >= 70 ? "bg-warning" : "bg-success")} style={{ width: `${Math.min(100, usedPct)}%` }} />
      </div>
      <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">
        {startDate} &rarr; {endDate} · {remainingKm.toLocaleString()} km remaining
      </p>
    </div>
  );
});
