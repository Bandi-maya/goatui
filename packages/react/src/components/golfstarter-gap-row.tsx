"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterGapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes between the two groups. */
  gapMin: number;
  /** Minutes the hut aims for between groups. */
  targetMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A gap between groups row. Two group blocks with a span between them sized by the gap and a dashed span for the target, and a line in words (Gap 9 min, 1 min under the 10 min target, or Gap 12 min, 2 min over the 10 min target, or Gap 10 min, on the 10 min target). The frame turns to the warning token under the target. Minutes are props from the hut, nothing is advised. */
const GolfstarterGapRow = React.forwardRef<HTMLDivElement, GolfstarterGapRowProps>(({ gapMin, targetMin, className, ...props }, ref) => {
  const under = gapMin < targetMin;
  const span = Math.max(gapMin, targetMin, 1) * 1.2;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[under ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex items-center"><span className="h-6 w-4 rounded-md bg-foreground" /><span className="relative mx-0.5 h-6 flex-1"><span className="absolute top-1/2 h-0.5 bg-foreground" style={{ width: `${(gapMin / span) * 100}%` }} /><span className="absolute inset-y-1 border-r-2 border-dashed border-foreground" style={{ left: `${(targetMin / span) * 100}%` }} /></span><span className="h-6 w-4 rounded-md bg-foreground" /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{under ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{gapMin === targetMin ? `Gap ${gapMin} min, on the ${targetMin} min target` : under ? `Gap ${gapMin} min, ${targetMin - gapMin} min under the ${targetMin} min target` : `Gap ${gapMin} min, ${gapMin - targetMin} min over the ${targetMin} min target`}</p>
    </div>
  );
});
GolfstarterGapRow.displayName = "GolfstarterGapRow";

export { GolfstarterGapRow };
