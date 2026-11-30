"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeSwapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Battery charge in percent. */
  pct: number;
  /** Kilometres one percent of charge covers. */
  kmPerPct: number;
  /** Kilometres still on the run. */
  runKm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(1));

/** A battery swap row. A charge bar with the range it covers and a line in words (Battery 62%, 31 km range, 7 km spare on the 24 km run, or Battery 18%, 9 km range, swap due, 3 km short of the 12 km run). The frame turns to the warning token when short. Values are props from the desk, nothing is advised. */
const DispatchbikeSwapRow = React.forwardRef<HTMLDivElement, DispatchbikeSwapRowProps>(({ pct, kmPerPct, runKm, className, ...props }, ref) => {
  const range = pct * kmPerPct;
  const short = range < runKm;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[short ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="h-4 w-full rounded-md border-2 border-foreground bg-card"><span className={cn("block h-full bg-foreground", short && "opacity-70")} style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{short ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{short ? `Battery ${pct}%, ${num(range)} km range, swap due, ${num(runKm - range)} km short of the ${runKm} km run` : `Battery ${pct}%, ${num(range)} km range, ${num(range - runKm)} km spare on the ${runKm} km run`}</p>
    </div>
  );
});
DispatchbikeSwapRow.displayName = "DispatchbikeSwapRow";

export { DispatchbikeSwapRow };
