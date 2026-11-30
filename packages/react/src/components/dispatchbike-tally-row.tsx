"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeTallyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jobs finished this shift. */
  done: number;
  /** Jobs the desk plans for the shift. */
  target: number;
}


/** A shift tally row. A bar filled to the jobs done with a mark at the target and a line in words (Shift 18 of 25 jobs, 7 to target, or Shift 25 of 25 jobs, target met). Counts are props from the desk, nothing is scored. */
const DispatchbikeTallyRow = React.forwardRef<HTMLDivElement, DispatchbikeTallyRowProps>(({ done, target, className, ...props }, ref) => {
  const met = done >= target;
  const top = Math.max(done, target, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(done / top) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(target / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{met ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{met ? `Shift ${done} of ${target} jobs, target met` : `Shift ${done} of ${target} jobs, ${target - done} to target`}</p>
    </div>
  );
});
DispatchbikeTallyRow.displayName = "DispatchbikeTallyRow";

export { DispatchbikeTallyRow };
