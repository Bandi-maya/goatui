"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepCallsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Calls done. */
  done: number;
  /** Calls booked today. */
  calls: number;
}


/** A calls row. A house for each call booked today, solid with a tick for one done and an outline for one to come, and a line in words (Calls 4 of 7 calls done). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepCallsRow = React.forwardRef<HTMLDivElement, ChimneysweepCallsRowProps>(({ done, calls, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(calls, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8" fill={i < done ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 12l9-8 9 8v9H3z" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Calls ${done} of ${calls} calls done`}</p>
    </div>
  );
});
ChimneysweepCallsRow.displayName = "ChimneysweepCallsRow";

export { ChimneysweepCallsRow };
