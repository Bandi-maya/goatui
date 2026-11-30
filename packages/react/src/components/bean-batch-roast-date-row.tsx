"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeanBatchRoastDateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bean?: string;
  roastDate?: string;
  daysOff?: number;
}

/** Bean batch roast date row: a batch with its roast date and days off roast, flagged resting, peak, fading or stale. */
export const BeanBatchRoastDateRow = React.forwardRef<HTMLDivElement, BeanBatchRoastDateRowProps>(function BeanBatchRoastDateRow(
  { className, bean = "Ethiopia Guji, washed", roastDate = "Roasted 20 Nov", daysOff = 9, ...props }, ref
) {
  const state = daysOff < 5 ? "Resting" : daysOff <= 21 ? "Peak" : daysOff <= 35 ? "Fading" : "Stale";
  const tone = state === "Peak" ? "border-success/40 bg-success/10 text-success" : state === "Stale" ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-warning/40 bg-warning/10 text-warning";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bean}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{roastDate} · {daysOff} days off roast</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium", tone)}>{state}</span>
    </div>
  );
});
