"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeDropRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops finished on this run. */
  done: number;
  /** Stops on the run. */
  total: number;
}


/** A drop progress row. One cell per stop, a tick in the finished ones and a ring in the rest, and a line in words (Drop 3 of 5 done, 2 left, or All 5 drops done). Counts are props from the desk, nothing is routed. */
const DispatchbikeDropRow = React.forwardRef<HTMLDivElement, DispatchbikeDropRowProps>(({ done, total, className, ...props }, ref) => {
  const d = Math.min(Math.max(done, 0), total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (
        <span key={i} className={cn("flex h-8 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < d ? "bg-foreground text-card" : "bg-card text-foreground")}>{i < d ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d === total ? `All ${total} drops done` : `Drop ${d} of ${total} done, ${total - d} left`}</p>
    </div>
  );
});
DispatchbikeDropRow.displayName = "DispatchbikeDropRow";

export { DispatchbikeDropRow };
