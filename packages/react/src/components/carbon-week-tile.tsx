"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CarbonDay { label: string; /** kg of CO2e. */ kg: number }

export interface CarbonWeekTileProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly CarbonDay[];
  /** Last week total in kg, for the comparison. */
  lastWeekKg?: number;
}

/** A week of home carbon in kg, one horizontal bar per day with the number at the end, the total on top and a sentence on the change from last week. */
const CarbonWeekTile = React.forwardRef<HTMLDivElement, CarbonWeekTileProps>(({ days, lastWeekKg, className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.kg, 0), max = Math.max(0.01, ...days.map((d) => d.kg)), diff = lastWeekKg ? Math.round(((total - lastWeekKg) / lastWeekKg) * 100) : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Carbon this week</p><p className="text-sm text-foreground"><span className="text-2xl font-semibold tabular-nums">{total.toFixed(1)}</span> kg CO2e</p></div>
      <ol className="mt-2 flex flex-col gap-1">{days.map((d) => (
        <li key={d.label} className="flex items-center gap-2" aria-label={`${d.label}: ${d.kg.toFixed(1)} kg`}>
          <span aria-hidden className="w-8 shrink-0 text-xs text-muted-foreground">{d.label}</span>
          <span aria-hidden className="h-3 flex-1"><span className={cn("block h-full rounded-sm border border-foreground", d.kg === max ? "bg-foreground" : "bg-transparent")} style={{ width: `${(d.kg / max) * 100}%` }} /></span>
          <span aria-hidden className="w-9 shrink-0 text-right text-xs tabular-nums text-foreground">{d.kg.toFixed(1)}</span>
        </li>
      ))}</ol>
      {diff !== undefined && <p className="mt-2 text-xs text-muted-foreground">{diff === 0 ? "Same as last week." : `${Math.abs(diff)}% ${diff > 0 ? "more" : "less"} than last week.`} The solid bar is the highest day.</p>}
    </div>
  );
});
CarbonWeekTile.displayName = "CarbonWeekTile";

export { CarbonWeekTile };
