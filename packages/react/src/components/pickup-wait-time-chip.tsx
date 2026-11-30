"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PickupWaitTimeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  waitedMinutes?: number;
  freeMinutes?: number;
}

/** Pickup wait time chip: how long the driver has waited and whether the free wait is over. */
export const PickupWaitTimeChip = React.forwardRef<HTMLSpanElement, PickupWaitTimeChipProps>(function PickupWaitTimeChip(
  { className, waitedMinutes = 2, freeMinutes = 5, ...props }, ref
) {
  const over = waitedMinutes > freeMinutes;
  const left = freeMinutes - waitedMinutes;
  const tone = over ? "border-destructive/40 bg-destructive/10 text-destructive" : left <= 1 ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", tone, className)} {...props}>
      <span className="font-bold tabular-nums">Waited {waitedMinutes} min</span>
      <span className="break-words font-medium">{over ? `Waiting charge from min ${freeMinutes + 1}` : `${left} free min left`}</span>
    </span>
  );
});
