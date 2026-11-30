"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UtilityMeterReadingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label?: string;
  reading?: number;
  unitLabel?: string;
  changePct?: number;
}

/** Utility meter reading tile: the latest meter reading with the change against last month. */
export const UtilityMeterReadingTile = React.forwardRef<HTMLDivElement, UtilityMeterReadingTileProps>(function UtilityMeterReadingTile(
  { className, label = "Electricity", reading = 18420, unitLabel = "kWh", changePct = 8, ...props }, ref
) {
  const up = changePct > 0;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">{label} meter</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{reading.toLocaleString("en-IN")} <span className="text-sm font-medium text-muted-foreground">{unitLabel}</span></p>
      <p className={cn("mt-1 text-xs font-medium tabular-nums", changePct === 0 ? "text-muted-foreground" : up ? "text-warning" : "text-success")}>
        {changePct === 0 ? "Same as last month" : `${up ? "Up" : "Down"} ${Math.abs(changePct)}% on last month`}
      </p>
    </div>
  );
});
