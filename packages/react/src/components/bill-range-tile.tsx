"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BillRangeTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Low and high estimate. */
  low: number;
  high: number;
  /** Your budget for the bill. */
  budget?: number;
  /** Currency symbol or code before each number. */
  currency?: string;
  /** Billing period text. */
  period?: string;
}

/** An estimate for the next bill as a range, not one number. A scale shows the range as a thick band and the budget as a tick, and a sentence says whether the bill is likely under budget, could go either way, or is likely over. */
const BillRangeTile = React.forwardRef<HTMLDivElement, BillRangeTileProps>(({ low, high, budget, currency = "$", period = "This bill", className, ...props }, ref) => {
  const top = Math.max(high, budget ?? 0) * 1.15, pos = (v: number) => `${(v / top) * 100}%`;
  const verdict = budget === undefined ? "" : high <= budget ? "Likely under budget." : low > budget ? "Likely over budget." : "Could land either side of budget.";
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{period}</p>
      <p className="mt-0.5 text-2xl font-semibold tabular-nums text-foreground">{currency}{low} to {currency}{high}</p>
      <div role="img" aria-label={`Estimate ${currency}${low} to ${currency}${high}${budget !== undefined ? `, budget ${currency}${budget}` : ""}`} className="relative mt-3 h-4 rounded-sm border border-border">
        <span aria-hidden className="absolute inset-y-0 bg-foreground" style={{ left: pos(low), width: `calc(${pos(high)} - ${pos(low)})` }} />
        {budget !== undefined && <span aria-hidden className="absolute -inset-y-1.5 w-0.5 bg-foreground ring-2 ring-card" style={{ left: pos(budget) }} />}
      </div>
      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{currency}0</span>{budget !== undefined && <span>Budget {currency}{budget}</span>}</div>
      {verdict && <p className="mt-1 text-sm font-semibold text-foreground">{verdict}</p>}
    </div>
  );
});
BillRangeTile.displayName = "BillRangeTile";

export { BillRangeTile };
