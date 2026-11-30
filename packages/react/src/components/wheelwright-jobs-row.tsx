"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightJobsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jobs waiting. */
  waiting: number;
  /** Jobs being worked. */
  working: number;
  /** Jobs done. */
  done: number;
}


/** A jobs row. Three upright columns for waiting, working and done with heights following the counts and the count above each, and a line in words (Jobs 4 waiting, 2 working, 5 done). Counts are props from the bench, display only, nothing is advised. */
const WheelwrightJobsRow = React.forwardRef<HTMLDivElement, WheelwrightJobsRowProps>(({ waiting, working, done, className, ...props }, ref) => {
  const top = Math.max(waiting, working, done, 1);
  const col = (n: number, w: string, solid: boolean) => (
    <li className="flex flex-1 flex-col items-center gap-1"><span>{n}</span><span className={cn("block w-8 rounded-t-md border-2 border-foreground", solid ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(4, (n / top) * 48)}px` }} /><span>{w}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end border-b-2 border-foreground text-xs font-bold tabular-nums text-foreground">{col(waiting, "waiting", false)}{col(working, "working", false)}{col(done, "done", true)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Jobs ${waiting} waiting, ${working} working, ${done} done`}</p>
    </div>
  );
});
WheelwrightJobsRow.displayName = "WheelwrightJobsRow";

export { WheelwrightJobsRow };
