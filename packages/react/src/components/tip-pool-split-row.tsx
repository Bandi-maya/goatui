"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TipPoolSplitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  name: string;
  role: string;
  /** Hours worked. */
  hours: number;
  /** Total hours across the pool. */
  poolHours: number;
  /** Total tips in the pool. */
  pool: number;
  currency?: string;
}

/** A row in a tip pool split. Name and role, hours worked, the share as a percent of pool hours, and the amount, worked out by hours. The share bar has the percent written beside it. */
const TipPoolSplitRow = React.forwardRef<HTMLDivElement, TipPoolSplitRowProps>(({ name, role, hours, poolHours, pool, currency = "$", className, ...props }, ref) => {
  const share = poolHours > 0 ? hours / poolHours : 0, amt = (pool * share).toFixed(2);
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{name}<span className="ml-2 text-xs font-normal text-muted-foreground">{role}</span></p><p className="text-xs text-muted-foreground">{hours} h of {poolHours} h, {Math.round(share * 100)}% of pool</p><div aria-hidden className="mt-1 h-2 rounded-sm border border-foreground"><span className="block h-full bg-foreground" style={{ width: `${share * 100}%` }} /></div></div>
      <p className="shrink-0 text-base font-semibold tabular-nums text-foreground">{currency}{amt}</p>
    </div>
  );
});
TipPoolSplitRow.displayName = "TipPoolSplitRow";

export { TipPoolSplitRow };
