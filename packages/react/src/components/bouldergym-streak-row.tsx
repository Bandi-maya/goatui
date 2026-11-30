"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymStreakRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weeks climbed in a row. */
  weeks: number;
  /** Best run in weeks. */
  best: number;
}


/** A weekly streak row. A cell for each week up to the best run, solid for the current streak, and a line in words (Streak 5 weeks, best 9). Counts are props from the desk, display only, nothing is advised. */
const BouldergymStreakRow = React.forwardRef<HTMLDivElement, BouldergymStreakRowProps>(({ weeks, best, className, ...props }, ref) => {
  const total = Math.min(Math.max(weeks, best), 26);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex gap-0.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < weeks ? "bg-foreground" : "bg-card", i + 1 === best && "border-4")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Streak ${weeks} ${weeks === 1 ? "week" : "weeks"}, best ${best}`}</p>
    </div>
  );
});
BouldergymStreakRow.displayName = "BouldergymStreakRow";

export { BouldergymStreakRow };
