"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/ride-utils";

export interface ScheduledRideReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  when: string;
  from: string;
  to: string;
  rideType?: string;
  onEdit?: () => void;
  onCancel?: () => void;
}

const btn = cn("min-h-11 rounded-full bg-secondary px-3 text-sm font-semibold text-secondary-foreground", focusRing);

/** A booked future ride: time, route and optional edit and cancel actions. */
const ScheduledRideReminderRow = React.forwardRef<HTMLDivElement, ScheduledRideReminderRowProps>(({ when, from, to, rideType, onEdit, onCancel, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <div className="min-w-0 flex-1 text-sm">
      <p className="font-semibold">Scheduled ride · {when}</p>
      <p className="truncate text-muted-foreground">{from} to {to}{rideType ? ` · ${rideType}` : ""}</p>
    </div>
    {onEdit ? <button type="button" className={btn} onClick={onEdit}>Edit</button> : null}
    {onCancel ? <button type="button" className={btn} onClick={onCancel}>Cancel ride</button> : null}
  </div>
));
ScheduledRideReminderRow.displayName = "ScheduledRideReminderRow";

export { ScheduledRideReminderRow };
