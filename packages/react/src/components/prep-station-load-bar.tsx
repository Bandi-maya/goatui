"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrepStationLoadBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  station?: string;
  activeItems?: number;
  capacity?: number;
  oldestMinutes?: number;
}

/** Prep station load bar: open items against comfortable capacity. */
export const PrepStationLoadBar = React.forwardRef<HTMLDivElement, PrepStationLoadBarProps>(function PrepStationLoadBar(
  { className, station = "Grill", activeItems = 9, capacity = 8, oldestMinutes = 14, ...props }, ref
) {
  const pct = capacity > 0 ? Math.min(100, Math.round((activeItems / capacity) * 100)) : 0;
  const over = activeItems > capacity;
  const near = !over && activeItems >= capacity * 0.75;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{station}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          <span className={cn("font-semibold", over ? "text-destructive" : near ? "text-warning" : "text-foreground")}>{activeItems}</span>
          /{capacity} items · oldest {oldestMinutes} min
        </p>
      </div>
      <div
        className="mt-1.5 h-2 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={activeItems}
        aria-valuemin={0}
        aria-valuemax={capacity}
        aria-label={`${station} station: ${activeItems} of ${capacity} items`}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", over ? "bg-destructive" : near ? "bg-warning" : "bg-success")}
          style={{ width: `${pct}%` }}
        />
      </div>
      {over && <p className="mt-1 break-words text-xs text-destructive">Over capacity; fire starters for waiting tables first.</p>}
    </div>
  );
});
