"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreGapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gaps between one class and the next, per room. */
  gaps: BarreGap[];
  /** Fewest minutes the studio wants between classes. */
  minGap: number;
}

export interface BarreGap {
  id: string;
  /** Room as written. */
  room: string;
  /** Minutes between classes. */
  minutes: number;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A room turnover row. Each room with the minutes between one class ending and the next starting, a bar with a mark at the minimum, and Under the minimum with a cross or Enough with a tick in words. A line counts the short gaps (1 of 3 gaps under the 10 min minimum). Minutes are props from the timetable, nothing is rescheduled. */
const BarreGapRow = React.forwardRef<HTMLDivElement, BarreGapRowProps>(({ gaps, minGap, className, ...props }, ref) => {
  const top = Math.max(minGap, ...gaps.map((g) => g.minutes), 1);
  const short = gaps.filter((g) => g.minutes < minGap).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {gaps.map((g) => { const low = g.minutes < minGap; return (
          <li key={g.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[low ? "warning" : "plain"])}>
            <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-foreground">{g.room}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${g.minutes} min, ${low ? "under the minimum" : "enough"}`}</span></div>
            <div role="meter" aria-label={`${g.room} gap`} aria-valuemin={0} aria-valuemax={top} aria-valuenow={g.minutes} className="relative mt-2 h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(g.minutes / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(minGap / top) * 100}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{short === 0 ? `All ${gaps.length} gaps meet the ${minGap} min minimum` : `${short} of ${gaps.length} gaps under the ${minGap} min minimum`}</p>
    </div>
  );
});
BarreGapRow.displayName = "BarreGapRow";

export { BarreGapRow };
