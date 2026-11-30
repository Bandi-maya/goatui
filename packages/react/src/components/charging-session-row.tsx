"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChargingSessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  station?: string;
  date?: string;
  kwh?: number;
  durationMin?: number;
  cost?: string;
  /** Battery percent gained. */
  gainedPct?: number;
}

/** Charging session row: station, energy, duration, cost and charge gained. */
export const ChargingSessionRow = React.forwardRef<HTMLDivElement, ChargingSessionRowProps>(function ChargingSessionRow(
  { className, station = "Ather Grid, Indiranagar", date = "Nov 26", kwh = 22.4, durationMin = 38, cost = "Rs 410", gainedPct = 55, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-md bg-success/15 text-xs text-success">&#9889;</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm text-foreground">{station}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{date} · {kwh} kWh · {durationMin}m · +{gainedPct}%</p>
      </div>
      <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{cost}</span>
    </div>
  );
});
