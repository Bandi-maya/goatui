"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LogbookHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  hours?: string;
  note?: string;
}

/** Logbook hours row: hours logged so far out of the hours planned. */
export const LogbookHoursRow = React.forwardRef<HTMLDivElement, LogbookHoursRowProps>(function LogbookHoursRow(
  { className, hours = "18 of 40 hours logged", note = "Last entry 23 Nov 2026", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{hours}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{"Logged"}</span>
    </div>
  );
});
