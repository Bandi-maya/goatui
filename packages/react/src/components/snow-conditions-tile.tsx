"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SnowConditionsTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  baseCm?: number;
  summitCm?: number;
  newCm?: number;
  temperatureC?: number;
  surface?: string;
}

/** Snow conditions tile: base and summit depth, 24 hour snowfall and temperature. */
export const SnowConditionsTile = React.forwardRef<HTMLDivElement, SnowConditionsTileProps>(function SnowConditionsTile(
  { className, baseCm = 142, summitCm = 218, newCm = 12, temperatureC = -6, surface = "Packed powder", ...props }, ref
) {
  const cell = (label: string, value: string) => (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold tabular-nums text-foreground">{value}</p>
    </div>
  );
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">Snow conditions</p>
        <p className="break-words text-xs text-muted-foreground">{surface}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {cell("Base", `${baseCm} cm`)}
        {cell("Summit", `${summitCm} cm`)}
        {cell("New in 24 h", `${newCm} cm`)}
        {cell("Temperature", `${temperatureC}°C`)}
      </div>
    </div>
  );
});
