"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SoilMoistureRowProps extends React.HTMLAttributes<HTMLDivElement> {
  plant: string;
  /** Reading from 0 to 100 percent. */
  percent: number;
  /** Percent range the plant likes. Default 40 to 60. */
  ideal?: readonly [number, number];
}

/** A soil reading on a flat scale with zones named Dry, Good and Wet. A marker shows the reading, the ideal band is outlined, and the state is also written as Too dry, In range or Too wet. */
const SoilMoistureRow = React.forwardRef<HTMLDivElement, SoilMoistureRowProps>(({ plant, percent, ideal = [40, 60], className, ...props }, ref) => {
  const p = Math.max(0, Math.min(100, percent)), state = p < ideal[0] ? "Too dry" : p > ideal[1] ? "Too wet" : "In range";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{plant}</p><p className="shrink-0 text-sm text-foreground"><span className="font-semibold tabular-nums">{p}%</span> {state}</p></div>
      <div role="img" aria-label={`Soil moisture ${p} percent, ${state}. Ideal ${ideal[0]} to ${ideal[1]} percent.`} className="relative mt-3 h-4 rounded-md border-2 border-border">
        <span aria-hidden className="absolute inset-y-0 border-2 border-foreground" style={{ left: `${ideal[0]}%`, width: `${ideal[1] - ideal[0]}%`, top: -2, bottom: -2 }} />
        <span aria-hidden className="absolute -top-2 h-7 w-1.5 -translate-x-1/2 rounded-sm bg-foreground" style={{ left: `${p}%` }} />
      </div>
      <div aria-hidden className="mt-1.5 flex justify-between text-xs text-muted-foreground"><span>Dry</span><span>Good</span><span>Wet</span></div>
    </div>
  );
});
SoilMoistureRow.displayName = "SoilMoistureRow";

export { SoilMoistureRow };
