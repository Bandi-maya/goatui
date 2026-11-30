"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SubscriptionPickupDayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  day?: string;
  window?: string;
  frequency?: string;
  paused?: boolean;
}

/** Subscription pickup day row: the repeat pickup day and window for a subscription, and whether it is active or paused. */
export const SubscriptionPickupDayRow = React.forwardRef<HTMLDivElement, SubscriptionPickupDayRowProps>(function SubscriptionPickupDayRow(
  { className, day = "Every Tuesday", window = "Between 6 PM and 8 PM", frequency = "Weekly pickup and drop off", paused = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{day}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{window}</p>
        <p className="break-words text-xs text-muted-foreground">{frequency}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", paused ? "border-border bg-muted text-muted-foreground" : "border-success/40 bg-success/10 text-success")}>{paused ? "Paused" : "Active"}</span>
    </div>
  );
});
