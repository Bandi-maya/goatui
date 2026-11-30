"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymInductionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Inductions done. */
  done: number;
  /** Inductions booked. */
  booked: number;
}


/** An inductions row. A cell for each booked induction, solid when done and an outline when not, and a line in words (Induction 5 of 8 done). Counts are props from the desk, display only, nothing is advised. */
const BouldergymInductionRow = React.forwardRef<HTMLDivElement, BouldergymInductionRowProps>(({ done, booked, className, ...props }, ref) => {
  const total = Math.min(Math.max(booked, done), 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 w-6 rounded-md border-2 border-foreground", i < done ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Induction ${done} of ${booked} done`}</p>
    </div>
  );
});
BouldergymInductionRow.displayName = "BouldergymInductionRow";

export { BouldergymInductionRow };
