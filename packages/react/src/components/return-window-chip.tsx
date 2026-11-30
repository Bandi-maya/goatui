"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReturnWindowChipProps extends Omit<LoaderBaseProps, "children"> {
  /** ISO date (YYYY-MM-DD) of the last day to return. */
  deadline: string;
  /** Today as ISO date. Pass it in so server and client agree. */
  today: string;
  /** Days left at or below which the chip warns. */
  warnDays?: number;
}

const day = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return Date.UTC(y, m - 1, d) / 86400000; };

/** Chip that counts the days left in the return window. Warns when close, turns red once closed. */
export const ReturnWindowChip = React.forwardRef<HTMLDivElement, ReturnWindowChipProps>(({ deadline, today, warnDays = 3, className, label, ...props }, ref) => {
  const left = day(deadline) - day(today);
  const text = left < 0 ? "Return window closed" : left === 0 ? "Last day to return" : `${left} ${left === 1 ? "day" : "days"} left to return`;
  return (
    <div ref={ref} role="status" aria-label={label} className={cn("box-border inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", left < 0 ? "bg-destructive/15 text-destructive" : left <= warnDays ? "bg-warning/20 text-foreground" : "bg-muted text-muted-foreground", className)} {...props}>{text}</div>
  );
});
ReturnWindowChip.displayName = "ReturnWindowChip";
