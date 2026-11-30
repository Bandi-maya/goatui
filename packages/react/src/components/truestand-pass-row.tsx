"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandPassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Passes finished on the stand. */
  done: number;
  /** Passes planned for the wheel. */
  planned: number;
}


/** A truing pass row. One step per pass, filled when finished, and a line in words (Pass 2 of 4 done, 2 left, or All 4 passes done). Counts are props from the stand, nothing is advised. */
const TruestandPassRow = React.forwardRef<HTMLDivElement, TruestandPassRowProps>(({ done, planned, className, ...props }, ref) => {
  const d = Math.min(Math.max(done, 0), planned);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: planned }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < d ? "bg-foreground text-card" : "bg-card")}>{i < d ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d === planned ? `All ${planned} passes done` : `Pass ${d} of ${planned} done, ${planned - d} left`}</p>
    </div>
  );
});
TruestandPassRow.displayName = "TruestandPassRow";

export { TruestandPassRow };
