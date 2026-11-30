"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticRecallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Date of the last eye exam, as written. */
  lastOn: string;
  /** Date the next exam is due, as written. */
  dueOn: string;
  /** Whole months since the last exam, from the parent. */
  monthsSince: number;
  /** Months between exams. */
  intervalMonths: number;
  /** Months before the due date when the state turns to a warning. Defaults to 2. */
  warnWithinMonths?: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** An eye exam recall row. The last and next exam dates, a bar of the months since the last exam against the interval, and a state in words (Due in 10 months, Due in 1 month, Due now, Overdue by 3 months) with a frame from the plain, warning and destructive tokens. The parent supplies the months. */
const OpticRecallRow = React.forwardRef<HTMLDivElement, OpticRecallRowProps>(({ lastOn, dueOn, monthsSince, intervalMonths, warnWithinMonths = 2, className, ...props }, ref) => {
  const left = intervalMonths - monthsSince;
  const tone = left < 0 ? "destructive" : left <= warnWithinMonths ? "warning" : "plain";
  const m = (n: number) => `${n} ${n === 1 ? "month" : "months"}`;
  const word = left < 0 ? `Overdue by ${m(-left)}` : left === 0 ? "Due now" : `Due in ${m(left)}`;
  const pct = Math.min(100, Math.max(0, (monthsSince / Math.max(1, intervalMonths)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Last exam</p><p className="text-sm text-foreground">{lastOn}</p></div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Next exam</p><p className="text-sm text-foreground">{dueOn}</p></div>
      <div aria-hidden className="mt-2 h-2 w-full overflow-hidden rounded-sm border border-border"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 text-xs text-muted-foreground">{m(monthsSince)} of {m(intervalMonths)}</p>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
OpticRecallRow.displayName = "OpticRecallRow";

export { OpticRecallRow };
