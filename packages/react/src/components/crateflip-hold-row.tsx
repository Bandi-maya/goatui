"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipHoldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the record has been on hold. */
  heldDays: number;
  /** Days the shop keeps a hold. */
  limitDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hold shelf row. One cell per day of the hold, filled for each day gone, and a line in words (Held 5 of 7 days, 2 left, or Held 9 of 7 days, 2 past the hold). The frame turns to the warning token past the hold. Days are props from the counter, nothing is released. */
const CrateflipHoldRow = React.forwardRef<HTMLDivElement, CrateflipHoldRowProps>(({ heldDays, limitDays, className, ...props }, ref) => {
  const over = heldDays > limitDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(heldDays, limitDays) }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < heldDays ? "bg-foreground" : "bg-card", i >= limitDays && "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Held ${heldDays} of ${limitDays} days, ${heldDays - limitDays} past the hold` : `Held ${heldDays} of ${limitDays} days, ${limitDays - heldDays} left`}</p>
    </div>
  );
});
CrateflipHoldRow.displayName = "CrateflipHoldRow";

export { CrateflipHoldRow };
