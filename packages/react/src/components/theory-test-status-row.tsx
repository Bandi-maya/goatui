"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TheoryTestStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  test?: string;
  note?: string;
  passed?: boolean;
}

/** Theory test status row: the theory test booking and whether it is passed. */
export const TheoryTestStatusRow = React.forwardRef<HTMLDivElement, TheoryTestStatusRowProps>(function TheoryTestStatusRow(
  { className, test = "Theory test, 25 Nov", note = "Booked at the online portal", passed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{test}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", passed ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{passed ? "Passed" : "Booked"}</span>
    </div>
  );
});
