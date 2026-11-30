"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LateEntryCutoffNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  cutoff?: string;
  note?: string;
  passed?: boolean;
}

/** Late entry cutoff note row: the last time guests are let in and whether that time has passed. */
export const LateEntryCutoffNoteRow = React.forwardRef<HTMLDivElement, LateEntryCutoffNoteRowProps>(function LateEntryCutoffNoteRow(
  { className, cutoff = "Last entry 7:30 PM", note = "Doors close once the first flight is poured", passed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{cutoff}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", passed ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-success/40 bg-success/10 text-success")}>{passed ? "Closed" : "Open"}</span>
    </div>
  );
});
