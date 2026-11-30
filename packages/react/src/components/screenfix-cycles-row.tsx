"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixCyclesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Charge cycles the test reports. */
  cycles: number;
  /** Cycles the maker rates the battery for. */
  rated: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A charge cycles row. A bar for the cycles against the rated count, with a mark at the rating, and the state in words (612 cycles, rated for 500, 112 over, or 88 left). The frame turns to the warning token once over. Counts are props from the test, nothing is advised. */
const ScreenfixCyclesRow = React.forwardRef<HTMLDivElement, ScreenfixCyclesRowProps>(({ cycles, rated, className, ...props }, ref) => {
  const d = cycles - rated;
  const top = Math.max(cycles, rated, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d > 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Charge cycles" aria-valuemin={0} aria-valuemax={top} aria-valuenow={cycles} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(cycles / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(rated / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{`${cycles} cycles, rated for ${rated}, ${d > 0 ? `${d} over` : d === 0 ? "at the rating" : `${-d} left`}`}</p>
    </div>
  );
});
ScreenfixCyclesRow.displayName = "ScreenfixCyclesRow";

export { ScreenfixCyclesRow };
