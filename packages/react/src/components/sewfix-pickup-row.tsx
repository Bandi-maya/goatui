"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixPickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the machine has waited at the counter. */
  held: number;
  /** Days the counter holds a machine. */
  limitDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A pickup hold row. A tag outline with the days held filled and a line in words (Held 4 of 14 days, 10 left, or Held 16 days, 2 over the 14 day limit). The frame turns to the warning token past the limit. Days are props from the counter, nothing is advised. */
const SewfixPickupRow = React.forwardRef<HTMLDivElement, SewfixPickupRowProps>(({ held, limitDays, className, ...props }, ref) => {
  const over = held > limitDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="h-5 w-full overflow-hidden rounded-md border-2 border-dashed border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, (held / Math.max(limitDays, 1)) * 100)}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Held ${held} days, ${held - limitDays} over the ${limitDays} day limit` : `Held ${held} of ${limitDays} days, ${limitDays - held} left`}</p>
    </div>
  );
});
SewfixPickupRow.displayName = "SewfixPickupRow";

export { SewfixPickupRow };
