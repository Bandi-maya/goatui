"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PowerCapacityNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  capacity?: string;
  note?: string;
  covered?: boolean;
}

/** Power capacity note row: the power available on the floor with a note, and whether it covers the listed kit. */
export const PowerCapacityNoteRow = React.forwardRef<HTMLDivElement, PowerCapacityNoteRowProps>(function PowerCapacityNoteRow(
  { className, capacity = "63 A three phase on the floor", note = "Distribution box by the north wall", covered = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{capacity}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", covered ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{covered ? "Covers kit" : "Check kit"}</span>
    </div>
  );
});
