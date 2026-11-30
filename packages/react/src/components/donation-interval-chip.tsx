"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DonationIntervalChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Days since the last donation. Supplied by the parent. */
  daysSince: number;
  /** Days the drive requires between donations. */
  minDays: number;
}

/** A last donation interval chip. The gap in words (Last gave 40 days ago) and a state: Eligible again (success) or Eligible in 16 days (warning), from the minimum the drive supplies. */
const DonationIntervalChip = React.forwardRef<HTMLSpanElement, DonationIntervalChipProps>(({ daysSince, minDays, className, ...props }, ref) => {
  const left = minDays - daysSince;
  const ok = left <= 0;
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold text-foreground", ok ? "border-success" : "border-warning", className)} {...props}>
      <span>Last gave {daysSince} {daysSince === 1 ? "day" : "days"} ago</span>
      <span className="inline-flex items-center gap-1">{ok && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{ok ? "Eligible again" : `Eligible in ${left} ${left === 1 ? "day" : "days"}`}</span>
    </span>
  );
});
DonationIntervalChip.displayName = "DonationIntervalChip";

export { DonationIntervalChip };
