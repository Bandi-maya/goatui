"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentRepairJob {
  id: string;
  /** Part as written, for example Door zip. */
  part: string;
  /** Date as written. */
  date: string;
  /** Whether the job is open or fixed. */
  state: "open" | "fixed";
}

export interface TentRepairRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Repair jobs on one tent. */
  jobs: TentRepairJob[];
}

/** A repair log row. Each job with its part and date, a tick and the word Fixed when done, and a dashed outline with the word Open when not, and a line in words (2 open, 1 fixed). Jobs are props from the workshop, nothing is estimated. */
const TentRepairRow = React.forwardRef<HTMLDivElement, TentRepairRowProps>(({ jobs, className, ...props }, ref) => {
  const open = jobs.filter((j) => j.state === "open").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {jobs.map((j) => <li key={j.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", j.state === "open" ? "border-dashed border-border" : "border-border")}><span><span className="block text-sm font-semibold">{j.part}</span><span className="block text-muted-foreground">{j.date}</span></span><span className="inline-flex items-center gap-1 font-semibold">{j.state === "fixed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{j.state === "fixed" ? "Fixed" : "Open"}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{open} open, {jobs.length - open} fixed</p>
    </div>
  );
});
TentRepairRow.displayName = "TentRepairRow";

export { TentRepairRow };
