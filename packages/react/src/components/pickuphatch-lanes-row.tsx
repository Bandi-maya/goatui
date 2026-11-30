"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchLanesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hatches open now. */
  open: number;
  /** Hatches at the counter. */
  hatches: number;
}


/** A hatches open row. One door shaped cell per hatch, filled when open and dashed when shut, and a line in words (Hatches 2 of 3 open, or All 3 hatches open). Counts are props from the hatch, nothing is advised. */
const PickuphatchLanesRow = React.forwardRef<HTMLDivElement, PickuphatchLanesRowProps>(({ open, hatches, className, ...props }, ref) => {
  const o = Math.min(open, hatches);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-2">{Array.from({ length: hatches }, (_, i) => (<span key={i} className={cn("h-8 flex-1 rounded-t-md border-2 border-foreground", i < o ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o >= hatches ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{o >= hatches ? `All ${hatches} hatches open` : `Hatches ${o} of ${hatches} open`}</p>
    </div>
  );
});
PickuphatchLanesRow.displayName = "PickuphatchLanesRow";

export { PickuphatchLanesRow };
