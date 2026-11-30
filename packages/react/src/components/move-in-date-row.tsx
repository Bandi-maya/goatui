"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MoveInDateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  date?: string;
  daysAway?: number;
  noticeNote?: string;
  flexible?: boolean;
  onFlexibleChange?: (flexible: boolean) => void;
}

/** Move-in date row: target move-in date, days away and a flexibility toggle. */
export const MoveInDateRow = React.forwardRef<HTMLDivElement, MoveInDateRowProps>(function MoveInDateRow(
  { className, date = "Mon, 5 Jan", daysAway = 37, noticeNote = "Current notice period ends 31 Dec", flexible = false, onFlexibleChange, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{date} <span className="font-normal tabular-nums text-muted-foreground">· in {daysAway} days</span></p>
        <p className="break-words text-xs text-muted-foreground">{noticeNote}</p>
      </div>
      <button
        type="button"
        aria-pressed={flexible}
        onClick={() => onFlexibleChange?.(!flexible)}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium", flexible ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground", FOCUS_RING)}
      >
        {flexible ? "Flexible" : "Fixed date"}
      </button>
    </div>
  );
});
