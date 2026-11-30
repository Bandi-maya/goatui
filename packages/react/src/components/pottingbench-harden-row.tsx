"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchHardenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day of hardening off now. */
  day: number;
  /** Days the bench lists for hardening off. */
  days: number;
}


/** A hardening off row. One cell per listed day with a tick on each day done, and a line in words (Hardening day 3 of 7, 4 left, or Hardening day 7 of 7, complete). Days are props from the bench, nothing is advised. */
const PottingbenchHardenRow = React.forwardRef<HTMLDivElement, PottingbenchHardenRowProps>(({ day, days, className, ...props }, ref) => {
  const d = Math.min(Math.max(day, 0), days);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: days }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 border-foreground text-background", i < d ? "bg-foreground" : "bg-card text-foreground")}>{i < d ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= days ? `Hardening day ${d} of ${days}, complete` : `Hardening day ${d} of ${days}, ${days - d} left`}</p>
    </div>
  );
});
PottingbenchHardenRow.displayName = "PottingbenchHardenRow";

export { PottingbenchHardenRow };
