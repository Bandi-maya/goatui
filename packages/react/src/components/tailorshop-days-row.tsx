"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopDaysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days entries, each with its count. */
  days: TailorshopDay[];
}

export interface TailorshopDay {
  id: string;
  /** Weekday as written, such as Mon. */
  label: string;
  /** Jobs due that day. */
  jobs: number;
}

/** A days row. A bar for each weekday as tall as its jobs with the weekday under it, the busiest solid, and a line in words (Days 5 days, 18 jobs, busiest Thu). Counts are props from the bench, display only, nothing is advised. */
const TailorshopDaysRow = React.forwardRef<HTMLDivElement, TailorshopDaysRowProps>(({ days, className, ...props }, ref) => {
  const total = days.reduce((a, x) => a + x.jobs, 0);
  const top = Math.max(0, ...days.map((x) => x.jobs));
  const most = days.find((x) => x.jobs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-1.5 text-xs font-bold tabular-nums text-foreground">{days.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.jobs}</span><span className={cn("block w-6 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(6, top ? (x.jobs / top) * 56 : 6)}px` }} /><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 || !most || total === 0 ? "Days no jobs due" : `Days ${days.length} ${days.length === 1 ? "day" : "days"}, ${total} ${total === 1 ? "job" : "jobs"}, busiest ${most.label}`}</p>
    </div>
  );
});
TailorshopDaysRow.displayName = "TailorshopDaysRow";

export { TailorshopDaysRow };
