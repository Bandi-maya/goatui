"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeGroomingTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  run?: string;
  note?: string;
  groomed?: boolean;
}

/** Slope grooming time row: when a run was groomed and whether it is done. */
export const SlopeGroomingTimeRow = React.forwardRef<HTMLDivElement, SlopeGroomingTimeRowProps>(function SlopeGroomingTimeRow(
  { className, run = "Blue run 12, groomed overnight", note = "Grooming finished at 6 AM", groomed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{run}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", groomed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{groomed ? "Groomed" : "Not groomed"}</span>
    </div>
  );
});
