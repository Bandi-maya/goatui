"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SecurityQueueWaitChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  minutes?: number;
  checkpoint?: string;
}

/** Security queue wait chip: the current wait at a checkpoint, green under ten minutes and red over twenty five. */
export const SecurityQueueWaitChip = React.forwardRef<HTMLSpanElement, SecurityQueueWaitChipProps>(function SecurityQueueWaitChip(
  { className, minutes = 18, checkpoint = "Security, terminal 2 north", ...props }, ref
) {
  const tone = minutes <= 10 ? "border-success/40 bg-success/10 text-success" : minutes <= 25 ? "border-warning/40 bg-warning/10 text-warning" : "border-destructive/40 bg-destructive/10 text-destructive";
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", tone, className)} {...props}>
      <span className="font-bold tabular-nums">{minutes} min</span>
      <span className="break-words font-medium">{checkpoint}</span>
    </span>
  );
});
