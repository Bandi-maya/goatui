"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { fmtMoney, sumMoney } from "../lib/ride-utils";

export interface FareLine {
  label: string;
  /** Amount in major units. Use a negative number for a discount. */
  amount: number;
}

export interface FareEstimateBreakdownProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  lines: readonly FareLine[];
  currency?: string;
}

/** Fare lines with a computed total. The total is labelled as an estimate. Sums are done in cents. */
const FareEstimateBreakdown = React.forwardRef<HTMLDListElement, FareEstimateBreakdownProps>(({ lines, currency = "$", className, ...props }, ref) => {
  const total = sumMoney(lines.map((l) => l.amount));
  return (
    <dl ref={ref} className={cn("m-0 w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-sm text-card-foreground", className)} {...props}>
      {lines.map((l) => (
        <div key={l.label} className="flex justify-between py-1"><dt className="text-muted-foreground">{l.label}</dt><dd className="m-0 tabular-nums">{fmtMoney(l.amount, currency)}</dd></div>
      ))}
      <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold"><dt>Estimated total</dt><dd className="m-0 tabular-nums">{fmtMoney(total, currency)}</dd></div>
      <p className="mt-1 text-xs text-muted-foreground">The final fare may differ with route and time.</p>
    </dl>
  );
});
FareEstimateBreakdown.displayName = "FareEstimateBreakdown";

export { FareEstimateBreakdown };
