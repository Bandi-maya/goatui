"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchDampRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Reading from the bench meter in percent moisture. */
  value: number;
  /** Lowest value of the range the bench lists. */
  low: number;
  /** Highest value of the range the bench lists. */
  high: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));
const f = (n: number) => `${num(n)}%`;
const lab = (n: number) => `Moisture ${num(n)}%`;

/** A mix moisture row. A track for the listed range with a mark at the reading and a line in words (Moisture 42%, inside the 35% to 55% range, or Moisture 60%, 5% above the 35% to 55% range). The frame turns to the warning token outside the range. Values are props from the bench, nothing is advised. */
const PottingbenchDampRow = React.forwardRef<HTMLDivElement, PottingbenchDampRowProps>(({ value, low, high, className, ...props }, ref) => {
  const out = value < low || value > high;
  const lo = Math.min(value, low) - (high - low) * 0.5;
  const hi = Math.max(value, high) + (high - low) * 0.5;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const range = `${f(low)} to ${f(high)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(low), right: `calc(100% - ${pc(high)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(value) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{value > high ? `${lab(value)}, ${f(value - high)} above the ${range} range` : value < low ? `${lab(value)}, ${f(low - value)} below the ${range} range` : `${lab(value)}, inside the ${range} range`}</p>
    </div>
  );
});
PottingbenchDampRow.displayName = "PottingbenchDampRow";

export { PottingbenchDampRow };
