"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingHoldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days left on the hold. */
  daysLeft: number;
  /** Days the desk holds a date. */
  holdDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A provisional hold row. One cell for each hold day, filled while days remain, and a line in words (Hold 2 of 7 days left, or Hold lapsed 1 day ago). The frame turns to the warning token once lapsed. Days are props from the desk, nothing is advised. */
const HallbookingHoldRow = React.forwardRef<HTMLDivElement, HallbookingHoldRowProps>(({ daysLeft, holdDays, className, ...props }, ref) => {
  const lapsed = daysLeft < 0;
  const left = Math.max(0, Math.min(daysLeft, holdDays));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[lapsed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: holdDays }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < left ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{lapsed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{lapsed ? `Hold lapsed ${-daysLeft} ${daysLeft === -1 ? "day" : "days"} ago` : `Hold ${daysLeft} of ${holdDays} days left`}</p>
    </div>
  );
});
HallbookingHoldRow.displayName = "HallbookingHoldRow";

export { HallbookingHoldRow };
