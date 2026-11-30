"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the signing has run. */
  minutes: number;
  /** Minutes in the booked slot. */
  slotMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A signing slot row. Ten cells for the booked slot filled as minutes pass, with an extra dashed cell when it runs over, and a line in words (In 8 of 15 min, 7 left, or In 20 min, 5 over the 15 min slot). The frame turns to the warning token past the slot. Minutes are props from the desk, nothing is advised. */
const NotarydeskSlotRow = React.forwardRef<HTMLDivElement, NotarydeskSlotRowProps>(({ minutes, slotMin, className, ...props }, ref) => {
  const over = minutes > slotMin;
  const n = slotMin > 0 ? Math.min(10, Math.round((minutes / slotMin) * 10)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-3 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}{over ? <span className="h-3 flex-1 rounded-md border-2 border-dashed border-foreground bg-card" /> : null}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `In ${minutes} min, ${minutes - slotMin} over the ${slotMin} min slot` : `In ${minutes} of ${slotMin} min, ${slotMin - minutes} left`}</p>
    </div>
  );
});
NotarydeskSlotRow.displayName = "NotarydeskSlotRow";

export { NotarydeskSlotRow };
