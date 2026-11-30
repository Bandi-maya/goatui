"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineWeekRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with the framing jobs due on each. */
  days: MouldlineDay[];
  /** Most jobs the bench takes in a day. */
  cap: number;
}

export interface MouldlineDay {
  id: string;
  /** Day as written, for example Thu. */
  label: string;
  /** Jobs due that day. */
  jobs: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A jobs per day row. One column per day with a bar for the jobs due, a cross and a dashed outline over the cap, and a line that names the busiest day (Busiest: Thu, 6 jobs, over the cap of 5). Counts and the cap are props from the diary, nothing is moved. */
const MouldlineWeekRow = React.forwardRef<HTMLDivElement, MouldlineWeekRowProps>(({ days, cap, className, ...props }, ref) => {
  const top = Math.max(cap, ...days.map((d) => d.jobs), 1);
  const busy = days.reduce<MouldlineDay | undefined>((a, d) => (!a || d.jobs > a.jobs ? d : a), undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex h-20 items-end gap-2">
        {days.map((d) => { const o = d.jobs > cap; return (
          <div key={d.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="text-xs font-semibold text-foreground">{d.jobs}</span>
            <span aria-hidden className={cn("w-full rounded-md border-2 border-foreground", o ? "border-dashed bg-card" : "bg-foreground")} style={{ height: `${(d.jobs / top) * 70}%` }} />
            <span className="text-xs text-muted-foreground">{d.label}</span>
          </div>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!busy || busy.jobs === 0 ? "No jobs booked" : `Busiest: ${busy.label}, ${plural(busy.jobs, "job")}${busy.jobs > cap ? `, over the cap of ${cap}` : ""}`}</p>
    </div>
  );
});
MouldlineWeekRow.displayName = "MouldlineWeekRow";

export { MouldlineWeekRow };
