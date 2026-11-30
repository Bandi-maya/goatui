"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline, TrendBadge } from "../lib/stat-shared";

export interface FuelEconomyTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Recent fill-up economy readings, km/l. */
  readings?: number[];
  unit?: string;
}

/** Fuel economy trend tile: current km/l, sparkline and trend vs previous. */
export const FuelEconomyTile = React.forwardRef<HTMLDivElement, FuelEconomyTileProps>(function FuelEconomyTile(
  { className, readings = [14.2, 13.8, 14.6, 15.1, 14.4, 15.3], unit = "km/l", ...props }, ref
) {
  const current = readings[readings.length - 1] ?? 0;
  const prev = readings[readings.length - 2] ?? current;
  const trend = prev !== 0 ? ((current - prev) / prev) * 100 : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Fuel economy</p>
        <TrendBadge trend={Math.round(trend * 10) / 10} trendType={trend >= 0 ? "positive" : "negative"} />
      </div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
        {current.toFixed(1)} <span className="text-sm font-normal text-muted-foreground">{unit}</span>
      </p>
      <Sparkline data={readings.map((value) => ({ value }))} className="mt-2 h-10 w-full text-primary" />
      <p className="mt-1 text-[11px] text-muted-foreground">Last {readings.length} fill-ups</p>
    </div>
  );
});
