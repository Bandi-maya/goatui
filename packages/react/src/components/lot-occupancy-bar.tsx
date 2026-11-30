"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LotOccupancyBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lot?: string;
  occupied?: number;
  capacity?: number;
  note?: string;
}

/** Lot occupancy bar: filled bays against capacity with a full-lot tone. */
export const LotOccupancyBar = React.forwardRef<HTMLDivElement, LotOccupancyBarProps>(function LotOccupancyBar(
  { className, lot = "Basement 1", occupied = 84, capacity = 120, note = "12 EV bays free", ...props }, ref
) {
  const pct = capacity > 0 ? Math.min(100, Math.round((occupied / capacity) * 100)) : 0;
  const nearFull = pct >= 90;
  const busy = pct >= 70 && !nearFull;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{lot}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          <span className={cn("font-semibold", nearFull ? "text-destructive" : busy ? "text-warning" : "text-foreground")}>{occupied}</span>
          /{capacity} bays
          {nearFull && <span className="ml-1.5 font-medium text-destructive">nearly full</span>}
        </p>
      </div>
      <div
        className="mt-1.5 h-2 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={occupied}
        aria-valuemin={0}
        aria-valuemax={capacity}
        aria-label={`${lot}: ${occupied} of ${capacity} bays occupied`}
      >
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", nearFull ? "bg-destructive" : busy ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} />
      </div>
      {note && <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
