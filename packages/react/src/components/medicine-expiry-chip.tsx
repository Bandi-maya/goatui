"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MedicineExpiryChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Days until it expires. Zero is today and negative has expired. Supplied by the parent. */
  daysLeft: number;
}

/** A medicine expiry chip. A state in words (Expired 3 days ago, Expires today, Expires in 12 days, Expires in 8 months) with a solid, dashed or plain frame and a mark for the two urgent states. Thirty days or fewer is the warning range. */
const MedicineExpiryChip = React.forwardRef<HTMLSpanElement, MedicineExpiryChipProps>(({ daysLeft, className, ...props }, ref) => {
  const expired = daysLeft < 0, today = daysLeft === 0, soon = daysLeft > 0 && daysLeft <= 30;
  const word = expired ? `Expired ${-daysLeft} ${-daysLeft === 1 ? "day" : "days"} ago` : today ? "Expires today" : daysLeft > 90 ? `Expires in ${Math.round(daysLeft / 30)} months` : `Expires in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", expired || today ? "border-foreground bg-foreground text-background" : soon ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground", className)} {...props}>
      {(expired || today || soon) && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3l8 14H2zM10 8v4M10 14.5v.5" /></svg>}
      <span className="min-w-0 break-words">{word}</span>
    </span>
  );
});
MedicineExpiryChip.displayName = "MedicineExpiryChip";

export { MedicineExpiryChip };
