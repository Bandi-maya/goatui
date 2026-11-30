"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkHoldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the finished piece has waited for collection. */
  daysReady: number;
  /** Days the shop holds a finished piece. */
  holdDays: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A collection hold row. A bar for the days waiting against the hold, with a mark at the hold, and the state in words (Ready 3 days, held for 30 days, 27 left, or Ready 34 days, hold of 30 days passed by 4). The frame turns to the warning token once past. Days are props from the shop, nothing is advised. */
const TickworkHoldRow = React.forwardRef<HTMLDivElement, TickworkHoldRowProps>(({ daysReady, holdDays, className, ...props }, ref) => {
  const left = holdDays - daysReady;
  const top = Math.max(daysReady, holdDays, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[left < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Days waiting" aria-valuemin={0} aria-valuemax={top} aria-valuenow={daysReady} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(daysReady / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(holdDays / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{left < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{left < 0 ? `Ready ${plural(daysReady, "day")}, hold of ${plural(holdDays, "day")} passed by ${-left}` : `Ready ${plural(daysReady, "day")}, held for ${plural(holdDays, "day")}, ${left} left`}</p>
    </div>
  );
});
TickworkHoldRow.displayName = "TickworkHoldRow";

export { TickworkHoldRow };
