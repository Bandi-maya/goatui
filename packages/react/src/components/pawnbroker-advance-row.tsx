"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerAdvanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Amount lent. */
  advance: number;
  /** Appraised value as written on the ticket. */
  appraised: number;
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A loan share row. A bar filled to the amount lent out of the appraised value with the percentage at the right, and a line in words (Advance $300.00 of $500.00 appraised, 60%). Amounts are props from the desk, nothing is advised. */
const PawnbrokerAdvanceRow = React.forwardRef<HTMLDivElement, PawnbrokerAdvanceRowProps>(({ advance, appraised, currency = "$", className, ...props }, ref) => {
  const pct = appraised > 0 ? Math.round((advance / appraised) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, pct)}%` }} /></span>
        <span className="shrink-0">{`${pct}%`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Advance ${money(advance, currency)} of ${money(appraised, currency)} appraised, ${pct}%`}</p>
    </div>
  );
});
PawnbrokerAdvanceRow.displayName = "PawnbrokerAdvanceRow";

export { PawnbrokerAdvanceRow };
