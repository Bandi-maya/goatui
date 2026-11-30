"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankCycleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the tank has cycled. */
  day: number;
  /** Days the desk plans for the cycle. */
  days: number;
}


/** A tank cycle row. One cell per day filled for each day gone and a line in words (Cycle day 12 of 28, 16 left, or Cycle day 28 of 28, complete). Days are props from the desk, nothing is advised. */
const FishtankCycleRow = React.forwardRef<HTMLDivElement, FishtankCycleRowProps>(({ day, days, className, ...props }, ref) => {
  const d = Math.min(Math.max(day, 0), days);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-0.5">{Array.from({ length: days }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < d ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= days ? `Cycle day ${d} of ${days}, complete` : `Cycle day ${d} of ${days}, ${days - d} left`}</p>
    </div>
  );
});
FishtankCycleRow.displayName = "FishtankCycleRow";

export { FishtankCycleRow };
