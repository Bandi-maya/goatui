"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchHeldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the order has been held. */
  days: number;
  /** Days the hatch holds an order. */
  holdDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A held order row. One square per hold day, filled for each day gone with a dashed square for each day past the limit, and a line in words (Held 3 of 7 days, 4 left, or Held 9 days, 2 over the 7 day limit). The frame turns to the warning token past the limit. Days are props from the hatch, nothing is advised. */
const PickuphatchHeldRow = React.forwardRef<HTMLDivElement, PickuphatchHeldRowProps>(({ days, holdDays, className, ...props }, ref) => {
  const over = days > holdDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(days, holdDays) }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < Math.min(days, holdDays) ? "bg-foreground" : "bg-card", i >= holdDays && "border-dashed")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Held ${days} days, ${days - holdDays} over the ${holdDays} day limit` : `Held ${days} of ${holdDays} days, ${holdDays - days} left`}</p>
    </div>
  );
});
PickuphatchHeldRow.displayName = "PickuphatchHeldRow";

export { PickuphatchHeldRow };
