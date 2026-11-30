"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FareEstimateSurgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  low?: number;
  high?: number;
  surge?: number;
  currency?: string;
  distance?: string;
}

/** Fare estimate and surge row: the fare range for the trip and a demand multiplier when prices are up. */
export const FareEstimateSurgeRow = React.forwardRef<HTMLDivElement, FareEstimateSurgeRowProps>(function FareEstimateSurgeRow(
  { className, low = 14, high = 18, surge = 1, currency = "$", distance = "7.2 km, about 18 min", ...props }, ref
) {
  const up = surge > 1;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold tabular-nums text-foreground">{currency}{low} to {currency}{high}</p>
        <p className="break-words text-xs text-muted-foreground">{distance}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums", up ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-success/40 bg-success/10 text-success")}>{up ? `${surge}x demand` : "Standard fare"}</span>
    </div>
  );
});
