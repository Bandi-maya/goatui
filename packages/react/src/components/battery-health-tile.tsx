"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BatteryHealthTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  volts?: number;
  healthPct?: number;
}

/** Battery health tile: resting voltage and cold crank health, with a verdict. */
export const BatteryHealthTile = React.forwardRef<HTMLDivElement, BatteryHealthTileProps>(function BatteryHealthTile(
  { className, volts = 12.4, healthPct = 72, ...props }, ref
) {
  const verdict = healthPct >= 70 ? "Good" : healthPct >= 50 ? "Weak" : "Replace";
  const tone = healthPct >= 70 ? "text-success" : healthPct >= 50 ? "text-warning" : "text-destructive";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Battery</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{volts} V</p>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">Cold crank health {healthPct}%</p>
      <p className={cn("mt-1 text-sm font-semibold", tone)}>{verdict}</p>
    </div>
  );
});
