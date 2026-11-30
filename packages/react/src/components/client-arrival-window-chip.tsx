"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ClientArrivalWindowChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  from?: string;
  to?: string;
  /** Minutes relative to the window start: negative is early, over windowLength is late. */
  offsetMinutes?: number;
  windowLength?: number;
}

/** Client arrival window chip: the time window to arrive in, and whether the client is early, on time or late. */
export const ClientArrivalWindowChip = React.forwardRef<HTMLSpanElement, ClientArrivalWindowChipProps>(function ClientArrivalWindowChip(
  { className, from = "9:50 AM", to = "10:00 AM", offsetMinutes = 4, windowLength = 10, ...props }, ref
) {
  const early = offsetMinutes < 0;
  const late = offsetMinutes > windowLength;
  const label = early ? "Early" : late ? `${offsetMinutes - windowLength} min late` : "On time";
  const tone = late ? "border-destructive/40 bg-destructive/10 text-destructive" : early ? "border-primary/40 bg-primary/10 text-primary" : "border-success/40 bg-success/10 text-success";
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", tone, className)} {...props}>
      <span className="font-bold tabular-nums">Arrive {from} to {to}</span>
      <span className="font-medium">{label}</span>
    </span>
  );
});
