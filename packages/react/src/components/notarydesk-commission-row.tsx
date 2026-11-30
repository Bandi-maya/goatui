"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskCommissionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days left in the commission term. */
  daysLeft: number;
  /** Days in the whole term. */
  termDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A commission term row. A bar for the term with the days left filled from the end and a line in words (Term 120 of 365 days left, or Term lapsed 5 days ago). The frame turns to the warning token once lapsed. Days are props from the desk, nothing is advised. */
const NotarydeskCommissionRow = React.forwardRef<HTMLDivElement, NotarydeskCommissionRowProps>(({ daysLeft, termDays, className, ...props }, ref) => {
  const lapsed = daysLeft < 0;
  const left = Math.max(0, Math.min(daysLeft, termDays));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[lapsed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex h-4 w-full justify-end overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full border-l-2 border-card bg-foreground" style={{ width: `${termDays > 0 ? (left / termDays) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{lapsed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{lapsed ? `Term lapsed ${-daysLeft} ${daysLeft === -1 ? "day" : "days"} ago` : `Term ${daysLeft} of ${termDays} days left`}</p>
    </div>
  );
});
NotarydeskCommissionRow.displayName = "NotarydeskCommissionRow";

export { NotarydeskCommissionRow };
