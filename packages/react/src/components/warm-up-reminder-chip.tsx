"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WarmUpReminderChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  minutes?: number;
  startsAt?: string;
}

/** Warm up reminder chip: minutes until vocal warm ups start, warning when close. */
export const WarmUpReminderChip = React.forwardRef<HTMLSpanElement, WarmUpReminderChipProps>(function WarmUpReminderChip(
  { className, minutes = 20, startsAt = "6:40 PM", ...props }, ref
) {
  const soon = minutes <= 10;
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", soon ? "border-warning/40 bg-warning/10 text-warning" : "border-border bg-muted text-foreground", className)} {...props}>
      <span className="font-semibold tabular-nums">{minutes <= 0 ? "Warm up now" : `Warm up in ${minutes} min`}</span>
      <span className="tabular-nums opacity-80">{startsAt}</span>
    </span>
  );
});
