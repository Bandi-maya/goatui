"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallStopsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops the tech has finished. */
  done: number;
  /** Stops on the tech's list. */
  total: number;
}


/** A tech stops row. One cell per stop, filled for each one done, and a line in words (Stops 3 of 7 done, 4 left, or All 7 stops done). Counts are props from the desk, nothing is advised. */
const DoorcallStopsRow = React.forwardRef<HTMLDivElement, DoorcallStopsRowProps>(({ done, total, className, ...props }, ref) => {
  const d = Math.min(done, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("flex h-5 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < d ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d >= total ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{d >= total ? `All ${total} stops done` : `Stops ${d} of ${total} done, ${total - d} left`}</p>
    </div>
  );
});
DoorcallStopsRow.displayName = "DoorcallStopsRow";

export { DoorcallStopsRow };
