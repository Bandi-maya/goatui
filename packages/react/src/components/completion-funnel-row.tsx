"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CompletionFunnelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Stage name, for example Finished module 2. */
  stage: string;
  /** Students at this stage. */
  count: number;
  /** Students who enrolled, the top of the funnel. */
  enrolled: number;
  /** Students at the stage before, to show the drop. */
  previous?: number;
}

/** A completion funnel row. The stage name, the count and its percent of enrolled as text, a bar sized to that percent, and the drop from the stage before in words (Lost 38, 24% of the stage before). */
const CompletionFunnelRow = React.forwardRef<HTMLDivElement, CompletionFunnelRowProps>(({ stage, count, enrolled, previous, className, ...props }, ref) => {
  const pct = enrolled > 0 ? Math.round((count / enrolled) * 100) : 0;
  const lost = previous !== undefined ? Math.max(0, previous - count) : 0;
  const lostPct = previous ? Math.round((lost / previous) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2 text-sm text-foreground">
        <span className="font-semibold">{stage}</span>
        <span className="tabular-nums">{count.toLocaleString("en-US")} students, {pct}%</span>
      </div>
      <div aria-hidden className="mt-1 h-3.5 rounded-sm border-2 border-foreground"><span className="block h-full bg-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} /></div>
      {previous !== undefined && <p className="mt-0.5 text-xs text-muted-foreground">{lost === 0 ? "No one lost since the stage before" : `Lost ${lost}, ${lostPct}% of the stage before`}</p>}
    </div>
  );
});
CompletionFunnelRow.displayName = "CompletionFunnelRow";

export { CompletionFunnelRow };
