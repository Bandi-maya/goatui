"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SolarOutputTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Output right now in kW. */
  kw: number;
  /** Panel peak in kW. */
  peakKw: number;
  /** Energy made today in kWh. */
  todayKwh?: number;
  /** Home use right now in kW, for the export sentence. */
  useKw?: number;
}

/** Solar output right now. The kW is the big number, a twelve step bar shows the share of peak, a word says Idle, Low or Producing, and with the home use given a sentence says whether the house is exporting or importing. */
const SolarOutputTile = React.forwardRef<HTMLDivElement, SolarOutputTileProps>(({ kw, peakKw, todayKwh, useKw, className, ...props }, ref) => {
  const share = peakKw > 0 ? Math.min(1, kw / peakKw) : 0, steps = Math.round(share * 12), word = kw <= 0.05 ? "Idle" : share < 0.25 ? "Low" : "Producing", net = useKw !== undefined ? Math.round((kw - useKw) * 10) / 10 : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", word === "Producing" ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Solar</p><p className="text-xs font-semibold text-foreground">{word}</p></div>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{kw.toFixed(1)}<span className="text-sm font-normal text-muted-foreground"> kW of {peakKw.toFixed(1)} peak</span></p>
      <div role="img" aria-label={`${Math.round(share * 100)} percent of peak`} className="mt-2 flex gap-0.5">{Array.from({ length: 12 }, (_, i) => <span key={i} className={cn("h-3 flex-1 rounded-sm border border-foreground", i < steps ? "bg-foreground" : "bg-transparent")} />)}</div>
      {todayKwh !== undefined && <p className="mt-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground tabular-nums">{todayKwh.toFixed(1)} kWh</span> made today.</p>}
      {net !== undefined && <p className="text-xs text-muted-foreground">{net > 0 ? `Exporting ${net.toFixed(1)} kW to the grid.` : net < 0 ? `Importing ${Math.abs(net).toFixed(1)} kW from the grid.` : "Matching home use."}</p>}
    </div>
  );
});
SolarOutputTile.displayName = "SolarOutputTile";

export { SolarOutputTile };
