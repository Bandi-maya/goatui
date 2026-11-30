"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingCurfewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Planned finish in minutes after midnight. */
  finishMin: number;
  /** Curfew in minutes after midnight. */
  curfewMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A finish against curfew row. A line with a mark for the finish and a bar for the curfew, and a line in words (Finish 22:30, curfew 23:00, 30 min before, or Finish 23:20, curfew 23:00, 20 min past). The frame turns to the warning token past the curfew. Times are props from the desk, nothing is advised. */
const HallbookingCurfewRow = React.forwardRef<HTMLDivElement, HallbookingCurfewRowProps>(({ finishMin, curfewMin, className, ...props }, ref) => {
  const past = finishMin > curfewMin;
  const lo = Math.min(finishMin, curfewMin) - 60;
  const hi = Math.max(finishMin, curfewMin) + 60;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const diff = Math.abs(curfewMin - finishMin);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[past ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-6 w-full"><span className="absolute top-3 h-0.5 w-full bg-foreground" /><span className="absolute inset-y-0 w-1.5 rounded-md bg-foreground" style={{ left: pc(curfewMin) }} /><span className="absolute top-1 h-4 w-4 rounded-md border-2 border-foreground bg-card" style={{ left: `calc(${pc(finishMin)} - 8px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{past ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{finishMin === curfewMin ? `Finish ${clock(finishMin)}, at the ${clock(curfewMin)} curfew` : past ? `Finish ${clock(finishMin)}, curfew ${clock(curfewMin)}, ${diff} min past` : `Finish ${clock(finishMin)}, curfew ${clock(curfewMin)}, ${diff} min before`}</p>
    </div>
  );
});
HallbookingCurfewRow.displayName = "HallbookingCurfewRow";

export { HallbookingCurfewRow };
