"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuietHoursNoticeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  from?: string;
  to?: string;
  active?: boolean;
}

/** Quiet hours notice chip: the building quiet hours window, highlighted while it is in force. */
export const QuietHoursNoticeChip = React.forwardRef<HTMLSpanElement, QuietHoursNoticeChipProps>(function QuietHoursNoticeChip(
  { className, from = "10 PM", to = "6 AM", active = false, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", active ? "border-warning/40 bg-warning/10 text-warning" : "border-border bg-muted text-foreground", className)} {...props}>
      <span className="font-semibold">{active ? "Quiet hours now" : "Quiet hours"}</span>
      <span className="tabular-nums opacity-80">{from} to {to}</span>
    </span>
  );
});
