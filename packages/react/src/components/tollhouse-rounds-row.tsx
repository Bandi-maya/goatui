"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseRoundsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rounds of the span done. */
  done: number;
  /** Rounds planned. */
  planned: number;
}


/** A rounds row. A span drawn as an arch with a stop mark for each planned round, solid for one done and an outline for one left, and a line in words (Rounds 3 of 5 done). Counts are props from the log, display only, nothing is advised. */
const TollhouseRoundsRow = React.forwardRef<HTMLDivElement, TollhouseRoundsRowProps>(({ done, planned, className, ...props }, ref) => {
  const n = Math.min(planned, 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-12 text-foreground"><svg viewBox="0 0 100 24" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M2 22Q50 -12 98 22" vectorEffect="non-scaling-stroke" /></svg>{Array.from({ length: n }, (_, i) => (<span key={i} className={cn("absolute top-8 block h-4 w-4 -translate-x-1/2 rounded-full border-2 border-foreground", i < done ? "bg-foreground" : "bg-card")} style={{ left: `${n > 1 ? 4 + (i / (n - 1)) * 92 : 50}%` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rounds ${done} of ${planned} done`}</p>
    </div>
  );
});
TollhouseRoundsRow.displayName = "TollhouseRoundsRow";

export { TollhouseRoundsRow };
