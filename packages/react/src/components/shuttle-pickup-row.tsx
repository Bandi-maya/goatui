"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShuttlePickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pickup stop name. */
  stop: string;
  /** Scheduled time text. */
  time: string;
  /** Bus label, for example Bus 2. */
  bus: string;
  /** Guests on this pickup. */
  guests: number;
  /** Minutes late. Zero or less is on time. Supplied by the parent. */
  lateMin?: number;
}

/** A shuttle bus pickup row. Stop, time and bus, guest count, and a state in words (On time, Late by 8 min) with a frame from the success and warning tokens. Lateness comes from the parent. */
const ShuttlePickupRow = React.forwardRef<HTMLDivElement, ShuttlePickupRowProps>(({ stop, time, bus, guests, lateMin = 0, className, ...props }, ref) => {
  const late = lateMin > 0;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border-2 bg-card p-3", late ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[8rem]"><p className="break-words text-sm font-semibold text-foreground">{stop}</p><p className="text-xs text-muted-foreground">{time}, {bus}, {guests} {guests === 1 ? "guest" : "guests"}</p></div>
      <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{!late && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `Late by ${lateMin} min` : "On time"}</p>
    </div>
  );
});
ShuttlePickupRow.displayName = "ShuttlePickupRow";

export { ShuttlePickupRow };
