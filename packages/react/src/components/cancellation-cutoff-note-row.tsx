"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CancellationCutoffNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  cutoff?: string;
  hoursLeft?: number;
  note?: string;
}

/** Cancellation cutoff note row: the last moment to change or cancel an order, and how long is left. */
export const CancellationCutoffNoteRow = React.forwardRef<HTMLDivElement, CancellationCutoffNoteRowProps>(function CancellationCutoffNoteRow(
  { className, cutoff = "Free changes until Wed 3 Dec, 5 PM", hoursLeft = 52, note = "After this the cake is in production and the deposit is kept.", ...props }, ref
) {
  const passed = hoursLeft <= 0;
  const soon = !passed && hoursLeft <= 24;
  const label = passed ? "Cutoff passed" : soon ? `${hoursLeft} h left` : `${Math.floor(hoursLeft / 24)} d ${hoursLeft % 24} h left`;
  const tone = passed ? "border-destructive/40 bg-destructive/10 text-destructive" : soon ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{cutoff}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums", tone)}>{label}</span>
    </div>
  );
});
