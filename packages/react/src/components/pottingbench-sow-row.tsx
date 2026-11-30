"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchSowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days since the seed was sown. */
  days: number;
  /** Days the bench lists for sprouting. */
  windowDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A sowing days row. A row of dots, one for each listed day, filled for each day gone with a dashed dot for each day past the window, and a line in words (Sown 6 of 10 days, 4 left, or Sown 12 days, 2 over the 10 day window). The frame turns to the warning token past the window. Days are props from the bench, nothing is advised. */
const PottingbenchSowRow = React.forwardRef<HTMLDivElement, PottingbenchSowRowProps>(({ days, windowDays, className, ...props }, ref) => {
  const over = days > windowDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(days, windowDays) }, (_, i) => (<span key={i} className={cn("h-3 flex-1 rounded-full border-2 border-foreground", i < Math.min(days, windowDays) ? "bg-foreground" : "bg-card", i >= windowDays && "border-dashed")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Sown ${days} days, ${days - windowDays} over the ${windowDays} day window` : `Sown ${days} of ${windowDays} days, ${windowDays - days} left`}</p>
    </div>
  );
});
PottingbenchSowRow.displayName = "PottingbenchSowRow";

export { PottingbenchSowRow };
