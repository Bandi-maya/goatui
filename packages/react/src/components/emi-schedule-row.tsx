"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScheduleEntry {
  monthLabel: string;
  emiLabel: string;
  principalLabel: string;
  interestLabel: string;
  balanceLabel: string;
}

/** One month of an amortization schedule, with the principal-interest split inside the EMI. */
export interface EmiScheduleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: ScheduleEntry[];
}

export const EmiScheduleRow = React.forwardRef<HTMLDivElement, EmiScheduleRowProps>(
  function EmiScheduleRow(
    {
      className,
      entries = [
        { monthLabel: "Dec 2026", emiLabel: "Rs 24,300", principalLabel: "Rs 8,100", interestLabel: "Rs 16,200", balanceLabel: "Rs 31.9L" },
        { monthLabel: "Jan 2027", emiLabel: "Rs 24,300", principalLabel: "Rs 8,160", interestLabel: "Rs 16,140", balanceLabel: "Rs 31.8L" },
        { monthLabel: "Feb 2027", emiLabel: "Rs 24,300", principalLabel: "Rs 8,220", interestLabel: "Rs 16,080", balanceLabel: "Rs 31.7L" },
      ],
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
        <p className="font-serif text-lg text-foreground">EMI schedule</p>
        <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-x-3 border-b border-border pb-1 text-[10px] uppercase tracking-wide text-muted-foreground">
          <span>Month</span>
          <span className="text-right">Principal + interest</span>
          <span className="text-right">Balance</span>
        </div>
        <ul>
          {entries.map((e) => (
            <li key={e.monthLabel} className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-3 border-b border-dashed border-border py-2 text-sm last:border-0">
              <span className="text-foreground tabular-nums">{e.monthLabel}
                <span className="block text-xs text-muted-foreground tabular-nums">EMI {e.emiLabel}</span>
              </span>
              <span className="text-right text-xs text-muted-foreground tabular-nums">
                <span className="text-success">{e.principalLabel}</span> + <span className="text-warning">{e.interestLabel}</span>
              </span>
              <span className="text-right text-foreground tabular-nums">{e.balanceLabel}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">Green pays down the loan; amber is the bank's interest.</p>
      </div>
    );
  }
);

export default EmiScheduleRow;
