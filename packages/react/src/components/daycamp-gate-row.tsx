"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampGateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes of the day the dog arrived. */
  arrivedMin: number;
  /** Minutes of the day the drop-off window opens. */
  opensMin: number;
  /** Minutes of the day the drop-off window closes. */
  closesMin: number;
}

const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/** A drop-off window row. A track for the window with a mark where the dog arrived and a line in words (Arrived 8:10, inside the 7:30 to 9:00 window, or Arrived 9:20, 20 min after the 9:00 window). Times are props from the desk as minutes of the day, nothing is advised. */
const DaycampGateRow = React.forwardRef<HTMLDivElement, DaycampGateRowProps>(({ arrivedMin, opensMin, closesMin, className, ...props }, ref) => {
  const before = arrivedMin < opensMin;
  const after = arrivedMin > closesMin;
  const lo = Math.min(arrivedMin, opensMin) - 15;
  const hi = Math.max(arrivedMin, closesMin) + 15;
  const pc = (m: number) => `${((m - lo) / (hi - lo)) * 100}%`;
  const win = `${clock(opensMin)} to ${clock(closesMin)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", before || after ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(opensMin), right: `calc(100% - ${pc(closesMin)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(arrivedMin) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{before || after ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{before ? `Arrived ${clock(arrivedMin)}, ${opensMin - arrivedMin} min before the ${win} window` : after ? `Arrived ${clock(arrivedMin)}, ${arrivedMin - closesMin} min after the ${win} window` : `Arrived ${clock(arrivedMin)}, inside the ${win} window`}</p>
    </div>
  );
});
DaycampGateRow.displayName = "DaycampGateRow";

export { DaycampGateRow };
