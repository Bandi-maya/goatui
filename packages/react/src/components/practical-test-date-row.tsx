"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PracticalTestDateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  note?: string;
}

/** Practical test date row: the date and time of the practical test. */
export const PracticalTestDateRow = React.forwardRef<HTMLDivElement, PracticalTestDateRowProps>(function PracticalTestDateRow(
  { className, date = "Practical test, 18 Jan 2027, 9:40 AM", note = "Test booked through the licensing site", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{date}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{"Test"}</span>
    </div>
  );
});
