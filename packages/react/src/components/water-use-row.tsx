"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WaterUseRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Litres used today. */
  litres: number;
  /** Typical litres for the same point of the day. */
  typical: number;
  /** Litres that flowed overnight, a sign of a leak when above about 5. */
  overnight?: number;
  label?: string;
}

/** Household water use against a typical day. Litres used, a bar with a tick at the typical level, the difference in words, and a Possible leak flag with the overnight litres when water ran while everyone slept. */
const WaterUseRow = React.forwardRef<HTMLDivElement, WaterUseRowProps>(({ litres, typical, overnight, label = "Water today", className, ...props }, ref) => {
  const top = Math.max(litres, typical) * 1.2 || 1, diff = typical > 0 ? Math.round(((litres - typical) / typical) * 100) : 0, leak = (overnight ?? 0) > 5;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", leak ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{label}</p><p className="text-sm text-foreground"><span className="text-2xl font-semibold tabular-nums">{litres}</span> L</p></div>
      <div role="img" aria-label={`${litres} litres, typical ${typical}`} className="relative mt-2 h-3 rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${(litres / top) * 100}%` }} /><span aria-hidden className="absolute -inset-y-1 w-0.5 bg-foreground ring-1 ring-card" style={{ left: `${(typical / top) * 100}%` }} /></div>
      <p className="mt-1 text-xs text-muted-foreground">{diff === 0 ? "Same as typical" : `${Math.abs(diff)}% ${diff > 0 ? "above" : "below"} typical`} ({typical} L). The tick is typical.</p>
      {leak && <p className="mt-1 text-sm font-semibold text-foreground"><span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>Possible leak: {overnight} L ran overnight.</p>}
    </div>
  );
});
WaterUseRow.displayName = "WaterUseRow";

export { WaterUseRow };
