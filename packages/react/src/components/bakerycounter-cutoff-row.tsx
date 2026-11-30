"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterCutoffRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pre-orders taken before the cut-off. */
  before: number;
  /** Pre-orders taken after the cut-off. */
  after: number;
  /** Cut-off time as written. */
  time: string;
}


/** A pre-order cut-off row. Two cells, a solid ticked cell for the orders before the cut-off and a dashed cell for the orders after it, each with its count, and a line in words (Cutoff 14 before 16:00, 3 after). Counts and the time are props from the desk, nothing is advised. */
const BakerycounterCutoffRow = React.forwardRef<HTMLDivElement, BakerycounterCutoffRowProps>(({ before, after, time, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums">
        <div className="flex flex-col items-center gap-0.5 rounded-md border-2 border-foreground bg-foreground py-2 text-background"><span className="flex items-center gap-1 text-base"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>{before}</span><span>{`before ${time}`}</span></div>
        <div className="flex flex-col items-center gap-0.5 rounded-md border-2 border-dashed border-foreground py-2 text-foreground"><span className="text-base">{after}</span><span>{`after ${time}`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cutoff ${before} before ${time}, ${after} after`}</p>
    </div>
  );
});
BakerycounterCutoffRow.displayName = "BakerycounterCutoffRow";

export { BakerycounterCutoffRow };
