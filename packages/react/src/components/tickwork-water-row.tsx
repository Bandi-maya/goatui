"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkWaterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Water resistance the case states, in bar. */
  statedBar: number;
  /** Pressure the case was tested to, in bar. */
  testedBar: number;
  /** True when the case held for the test time. */
  held: boolean;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A case seal test row. The stated rating and the tested pressure as two marks on a bar, and the result in words (Tested to 5 bar, stated 3 bar, held, or did not hold, or short of the rating). The frame turns to the destructive token when the case did not hold and the warning token when the test was below the rating. Figures are props from the bench, nothing is advised. */
const TickworkWaterRow = React.forwardRef<HTMLDivElement, TickworkWaterRowProps>(({ statedBar, testedBar, held, className, ...props }, ref) => {
  const short = held && testedBar < statedBar;
  const top = Math.max(statedBar, testedBar, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[!held ? "destructive" : short ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Tested pressure" aria-valuemin={0} aria-valuemax={top} aria-valuenow={testedBar} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(testedBar / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(statedBar / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{held && !short ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Tested to ${testedBar} bar, stated ${statedBar} bar, ${!held ? "did not hold" : short ? "short of the rating" : "held"}`}</p>
    </div>
  );
});
TickworkWaterRow.displayName = "TickworkWaterRow";

export { TickworkWaterRow };
