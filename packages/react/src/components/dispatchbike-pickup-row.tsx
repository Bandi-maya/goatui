"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikePickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes until the rider reaches the pickup. */
  etaMin: number;
  /** Minutes the shop will hold the parcel. */
  windowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A pickup timing row. Two bars, the minutes to the rider and the minutes the shop holds the parcel, and a line in words (Pickup in 8 min, within the 10 min window, or Pickup in 14 min, 4 min past the 10 min window). The frame turns to the warning token past the window. Minutes are props from the desk, nothing is sent. */
const DispatchbikePickupRow = React.forwardRef<HTMLDivElement, DispatchbikePickupRowProps>(({ etaMin, windowMin, className, ...props }, ref) => {
  const late = etaMin > windowMin;
  const top = Math.max(etaMin, windowMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "plain"], className)} {...props}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Hold</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(windowMin / top) * 70}%` }} /></div>
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Rider</span><span className={cn("h-3 rounded-md border-2 border-foreground", late ? "border-dashed bg-card" : "bg-card")} style={{ width: `${(Math.max(etaMin, 0) / top) * 70}%`, minWidth: "0.25rem" }} /></div>
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{late ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `Pickup in ${etaMin} min, ${etaMin - windowMin} min past the ${windowMin} min window` : `Pickup in ${etaMin} min, within the ${windowMin} min window`}</p>
    </div>
  );
});
DispatchbikePickupRow.displayName = "DispatchbikePickupRow";

export { DispatchbikePickupRow };
