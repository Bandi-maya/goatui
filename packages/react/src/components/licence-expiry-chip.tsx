"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LicenceExpiryChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Licence or permit name. */
  name: string;
  /** Days until expiry. Zero is today, negative is expired. Supplied by the parent. */
  daysLeft: number;
  /** Days left at or under which the chip warns. */
  warnAt?: number;
}

/** A licence and permit expiry chip. The name and the state in words (Valid, Expires in 12 days, Expires today, Expired 3 days ago) with a frame from the success, warning and destructive tokens. Dates come from the parent. */
const LicenceExpiryChip = React.forwardRef<HTMLSpanElement, LicenceExpiryChipProps>(({ name, daysLeft, warnAt = 30, className, ...props }, ref) => {
  const d = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
  const expired = daysLeft < 0, today = daysLeft === 0, soon = daysLeft > 0 && daysLeft <= warnAt;
  const word = expired ? `Expired ${d(-daysLeft)} ago` : today ? "Expires today" : soon ? `Expires in ${d(daysLeft)}` : "Valid";
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 rounded-md border-2 bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", expired ? "border-destructive" : today || soon ? "border-warning" : "border-success", className)} {...props}>
      <span>{name}</span><span>{word}</span>
    </span>
  );
});
LicenceExpiryChip.displayName = "LicenceExpiryChip";

export { LicenceExpiryChip };
