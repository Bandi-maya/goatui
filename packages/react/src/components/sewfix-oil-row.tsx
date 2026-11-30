"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixOilRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days since the machine was oiled. */
  days: number;
  /** Days the bench lists between oilings. */
  intervalDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A machine oiling row. A bar with a mark at the listed interval and the days gone filled, and a line in words (Oiled 20 of 30 days ago, 10 left, or Oiled 35 days ago, 5 over the 30 day interval). The frame turns to the warning token past the interval. Days are props from the bench, nothing is advised. */
const SewfixOilRow = React.forwardRef<HTMLDivElement, SewfixOilRowProps>(({ days, intervalDays, className, ...props }, ref) => {
  const over = days > intervalDays;
  const span = Math.max(days, intervalDays, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(days / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(intervalDays / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Oiled ${days} days ago, ${days - intervalDays} over the ${intervalDays} day interval` : `Oiled ${days} of ${intervalDays} days ago, ${intervalDays - days} left`}</p>
    </div>
  );
});
SewfixOilRow.displayName = "SewfixOilRow";

export { SewfixOilRow };
