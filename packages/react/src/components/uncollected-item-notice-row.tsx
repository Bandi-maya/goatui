"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface UncollectedItemNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  items?: string;
  note?: string;
  daysWaiting?: number;
}

/** Uncollected item notice row: items still on the shelf and how many days they have waited, with a badge that tightens over time. */
export const UncollectedItemNoticeRow = React.forwardRef<HTMLDivElement, UncollectedItemNoticeRowProps>(function UncollectedItemNoticeRow(
  { className, items = "Two dresses and a coat", note = "Reminder sent to the customer", daysWaiting = 9, ...props }, ref
) {
  const tone = daysWaiting > 30 ? "border-destructive/40 bg-destructive/10 text-destructive" : daysWaiting > 14 ? "border-warning/40 bg-warning/10 text-warning" : "border-border bg-muted text-muted-foreground";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{items}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone)}>{`${daysWaiting} days waiting`}</span>
    </div>
  );
});
