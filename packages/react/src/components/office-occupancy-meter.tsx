"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OfficeOccupancyMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  present: number;
  capacity: number;
  label?: string;
  /** Percent where the office counts as Busy. Default 60. */
  busyAt?: number;
}

/** How full the office is. People in, the capacity, a twenty step bar with a tick at the busy line, and one word: Quiet, Busy or Full, so the level is never colour alone. */
const OfficeOccupancyMeter = React.forwardRef<HTMLDivElement, OfficeOccupancyMeterProps>(({ present, capacity, label = "Office now", busyAt = 60, className, ...props }, ref) => {
  const pct = capacity > 0 ? Math.min(100, Math.round((present / capacity) * 100)) : 0, word = pct >= 100 ? "Full" : pct >= busyAt ? "Busy" : "Quiet", steps = Math.round(pct / 5);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{label}</p><p className="text-sm text-foreground"><span className="text-2xl font-semibold tabular-nums">{present}</span> of {capacity} in</p></div>
      <div role="img" aria-label={`${pct} percent full, ${word}`} className="relative mt-2 flex gap-0.5">
        {Array.from({ length: 20 }, (_, i) => <span key={i} className={cn("h-3 flex-1 rounded-sm border border-foreground", i < steps ? "bg-foreground" : "bg-transparent")} />)}
        <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-foreground ring-1 ring-card" style={{ left: `${busyAt}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground"><span className="font-semibold text-foreground">{word}</span>, {pct}% full. Busy from {busyAt}%.</p>
    </div>
  );
});
OfficeOccupancyMeter.displayName = "OfficeOccupancyMeter";

export { OfficeOccupancyMeter };
