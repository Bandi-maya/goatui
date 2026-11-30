"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HirePeriodCalendarRowProps extends Base {
  /** Start date text. */
  from: string;
  /** End date text. */
  to: string;
  /** Hire days. */
  days: number;
}

/** Hire period row with start, end and the number of days. */
export const HirePeriodCalendarRow = React.forwardRef<HTMLDivElement, HirePeriodCalendarRowProps>(({ from, to, days, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Hire period"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{from} to {to}</p>
      </div>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">{days} {days === 1 ? "day" : "days"}</span>
    </div>
  );
});
HirePeriodCalendarRow.displayName = "HirePeriodCalendarRow";
