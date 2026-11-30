"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DailyReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  child?: string;
  summary?: string;
  sent?: boolean;
}

/** Daily report row: a child's day summary written by staff and whether it has been sent to the parent. */
export const DailyReportRow = React.forwardRef<HTMLDivElement, DailyReportRowProps>(function DailyReportRow(
  { className, child = "Aarav, Robins group", summary = "Painting at 10, outdoor play, napped from 12:30 to 2:00", sent = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{child}</p>
        <p className="break-words text-xs text-muted-foreground">{summary}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", sent ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{sent ? "Sent" : "Draft"}</span>
    </div>
  );
});
