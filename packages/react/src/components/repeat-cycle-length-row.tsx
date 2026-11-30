"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RepeatCycleLengthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  cycle?: string;
  nextDue?: string;
}

/** Repeat cycle length row: the gap between repeats and the next one due. */
export const RepeatCycleLengthRow = React.forwardRef<HTMLDivElement, RepeatCycleLengthRowProps>(function RepeatCycleLengthRow(
  { className, cycle = "Every 28 days", nextDue = "Next repeat due 21 Dec 2026", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{cycle}</p>
        <p className="break-words text-xs text-muted-foreground">{nextDue}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{"Repeat"}</span>
    </div>
  );
});
