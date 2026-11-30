"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TabShareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  /** Who the share belongs to. */
  person: string;
  /** Their share of the tab. */
  amount: number;
  /** The whole tab. */
  total: number;
  paid?: boolean;
  onPaidChange?: (paid: boolean) => void;
  currency?: string;
}

/** A tab split row. The person, their share as an amount and a percent of the tab, a bar for the share, and a checkbox that marks it paid. The state is in words: Paid or Owes with the amount. */
const TabShareRow = React.forwardRef<HTMLDivElement, TabShareRowProps>(({ person, amount, total, paid = false, onPaidChange, currency = "$", className, ...props }, ref) => {
  const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
  const money = `${currency}${amount.toFixed(2)}`;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <label className="flex min-w-0 items-center gap-2 text-sm font-semibold text-foreground">
          <input type="checkbox" checked={paid} onChange={(e) => onPaidChange?.(e.target.checked)} aria-label={`${person} paid`} className="h-5 w-5 shrink-0 accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <span className="truncate">{person}</span>
        </label>
        <span className="text-sm font-semibold tabular-nums text-foreground">{money}</span>
      </div>
      <div aria-hidden className="mt-2 h-2.5 rounded-sm border-2 border-foreground"><span className={cn("block h-full", paid ? "bg-foreground" : "bg-muted-foreground")} style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 text-xs text-muted-foreground">{pct}% of the tab, {paid ? "Paid" : `Owes ${money}`}</p>
    </div>
  );
});
TabShareRow.displayName = "TabShareRow";

export { TabShareRow };
