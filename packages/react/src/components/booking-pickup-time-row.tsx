"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BookingPickupTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pickupAddress?: string;
  when?: string;
  asap?: boolean;
}

/** Booking pickup time row: where and when the taxi collects, as soon as possible or scheduled. */
export const BookingPickupTimeRow = React.forwardRef<HTMLDivElement, BookingPickupTimeRowProps>(function BookingPickupTimeRow(
  { className, pickupAddress = "22 Lakeview Road, Gate 2", when = "Today, 6:45 PM", asap = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{pickupAddress}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{asap ? "As soon as possible" : when}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", asap ? "border-warning/40 bg-warning/10 text-warning" : "border-primary/40 bg-primary/10 text-primary")}>{asap ? "ASAP" : "Scheduled"}</span>
    </div>
  );
});
