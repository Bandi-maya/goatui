"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepDaysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days entries, each with its count. */
  days: ChimneysweepDay[];
}

export interface ChimneysweepDay {
  id: string;
  /** Weekday as written, such as Mon. */
  label: string;
  /** Calls booked that day. */
  calls: number;
}

/** A days row. A bar for each weekday as tall as its calls with the weekday under it, the busiest solid, and a line in words (Days 5 days, 22 calls, busiest Thu). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepDaysRow = React.forwardRef<HTMLDivElement, ChimneysweepDaysRowProps>(({ days, className, ...props }, ref) => {
  const total = days.reduce((a, x) => a + x.calls, 0);
  const top = Math.max(0, ...days.map((x) => x.calls));
  const most = days.find((x) => x.calls === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-1.5 text-xs font-bold tabular-nums text-foreground">{days.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.calls}</span><span className={cn("block w-6 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(6, top ? (x.calls / top) * 56 : 6)}px` }} /><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 || !most || total === 0 ? "Days no calls" : `Days ${days.length} ${days.length === 1 ? "day" : "days"}, ${total} ${total === 1 ? "call" : "calls"}, busiest ${most.label}`}</p>
    </div>
  );
});
ChimneysweepDaysRow.displayName = "ChimneysweepDaysRow";

export { ChimneysweepDaysRow };
