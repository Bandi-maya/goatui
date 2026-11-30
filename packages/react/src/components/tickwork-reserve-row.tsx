"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkReserveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours the watch ran on a full wind. */
  ranHours: number;
  /** Hours the maker states. */
  statedHours: number;
}

const num = (n: number) => Number(n.toFixed(1));
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A power reserve row. A bar for the hours run against the hours stated and the gap in words (Ran 41 h, stated 44 h, 3 h under, or 2 h over, or matches). The frame turns to the warning token when under. Hours are props from the bench log, nothing is advised. */
const TickworkReserveRow = React.forwardRef<HTMLDivElement, TickworkReserveRowProps>(({ ranHours, statedHours, className, ...props }, ref) => {
  const d = ranHours - statedHours;
  const top = Math.max(ranHours, statedHours, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Hours run" aria-valuemin={0} aria-valuemax={top} aria-valuenow={ranHours} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(ranHours / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(statedHours / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Ran ${num(ranHours)} h, stated ${num(statedHours)} h, ${d === 0 ? "matches" : `${num(Math.abs(d))} h ${d < 0 ? "under" : "over"}`}`}</p>
    </div>
  );
});
TickworkReserveRow.displayName = "TickworkReserveRow";

export { TickworkReserveRow };
