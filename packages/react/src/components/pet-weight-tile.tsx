"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface PetWeightTileProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  /** Weekly weigh-ins, kg. */
  readings?: number[];
  /** Healthy range, kg. */
  idealMin?: number;
  idealMax?: number;
}

/** Pet weight trend tile: sparkline with ideal range check. */
export const PetWeightTile = React.forwardRef<HTMLDivElement, PetWeightTileProps>(function PetWeightTile(
  { className, petName = "Bruno", readings = [24.8, 24.5, 24.9, 25.2, 25.0, 24.7], idealMin = 23, idealMax = 25, ...props }, ref
) {
  const current = readings[readings.length - 1] ?? 0;
  const inRange = current >= idealMin && current <= idealMax;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Weight · {petName}</p>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", inRange ? "bg-success/15 text-success" : "bg-warning/15 text-warning")}>
          {inRange ? "In range" : "Out of range"}
        </span>
      </div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
        {current.toFixed(1)} <span className="text-sm font-normal text-muted-foreground">kg</span>
      </p>
      <Sparkline data={readings.map((value) => ({ value }))} className="mt-2 h-10 w-full text-primary" />
      <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">Ideal {idealMin}-{idealMax} kg · last {readings.length} weeks</p>
    </div>
  );
});
