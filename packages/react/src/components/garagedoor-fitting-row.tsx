"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorFittingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fitting days booked. */
  booked: number;
  /** Fitting days the job needs. */
  days: number;
}


/** A fitting days row. A numbered square for each day, ticked and solid when booked and dashed when not, and a line in words (Fitting 2 of 3 days booked). Days are props from the desk, nothing is advised. */
const GaragedoorFittingRow = React.forwardRef<HTMLDivElement, GaragedoorFittingRowProps>(({ booked, days, className, ...props }, ref) => {
  const b = Math.min(booked, days);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(days, 10) }, (_, i) => (<span key={i} className={cn("flex h-8 w-8 items-center justify-center gap-0.5 rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i < b ? "bg-foreground text-background" : "border-dashed text-foreground")}>{i + 1}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{b >= days ? `Fitting all ${days} days booked` : `Fitting ${b} of ${days} days booked`}</p>
    </div>
  );
});
GaragedoorFittingRow.displayName = "GaragedoorFittingRow";

export { GaragedoorFittingRow };
