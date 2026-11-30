"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

/** The date this loan dies, and how extra payments pull it closer. */
export interface PayoffForecastTileProps extends React.HTMLAttributes<HTMLDivElement> {
  loanName?: string;
  payoffDateLabel?: string;
  originalDateLabel?: string;
  pctPaid?: number;
}

export const PayoffForecastTile = React.forwardRef<HTMLDivElement, PayoffForecastTileProps>(
  function PayoffForecastTile(
    {
      className,
      loanName = "Home loan, Sample Bank",
      payoffDateLabel = "Mar 2041",
      originalDateLabel = "Jul 2043",
      pctPaid = 22,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-primary" />
          <p className="truncate text-sm text-muted-foreground">{loanName}</p>
        </div>
        <p className="mt-2 font-serif text-2xl text-foreground tabular-nums">{payoffDateLabel}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          projected debt-free date, was <span className="line-through tabular-nums">{originalDateLabel}</span>
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border" role="img" aria-label={`${pctPaid}% of principal repaid`}>
          <span className="block h-full rounded-full bg-primary" style={{ width: `${pctPaid}%` }} />
        </div>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">
          {pctPaid}% of principal repaid. Extra payments so far pulled the date in by 28 months.
        </p>
      </div>
    );
  }
);

export default PayoffForecastTile;
