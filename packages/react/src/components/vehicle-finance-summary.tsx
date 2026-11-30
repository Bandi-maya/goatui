"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money } from "../lib/mkt-utils";

export interface VehicleFinanceSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  price: number;
  down: number;
  /** Annual percentage rate, for example 7.5. */
  apr: number;
  termMonths: number;
  currency?: string;
}

const payment = (loan: number, apr: number, n: number) => {
  if (loan <= 0 || n <= 0) return 0;
  const r = apr / 100 / 12;
  return r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
};

/** A finance summary: monthly payment, total interest and total cost. A quote, not an offer. */
const VehicleFinanceSummary = React.forwardRef<HTMLDivElement, VehicleFinanceSummaryProps>(({ price, down, apr, termMonths, currency = "$", className, ...props }, ref) => {
  const loan = Math.max(0, price - down);
  const m = payment(loan, apr, termMonths);
  const interest = Math.max(0, m * termMonths - loan);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <span className="text-xs text-muted-foreground">Estimated payment</span>
      <div className="text-3xl font-bold tabular-nums">{money(m, currency)}<span className="text-sm font-normal text-muted-foreground"> / mo</span></div>
      <dl className="mt-3 divide-y divide-border text-sm">
        <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Loan amount</dt><dd className="tabular-nums">{money(loan, currency)}</dd></div>
        <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Term and rate</dt><dd className="tabular-nums">{termMonths} months at {apr}%</dd></div>
        <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Total interest</dt><dd className="tabular-nums">{money(interest, currency)}</dd></div>
        <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Total cost</dt><dd className="font-bold tabular-nums">{money(down + m * termMonths, currency)}</dd></div>
      </dl>
    </div>
  );
});
VehicleFinanceSummary.displayName = "VehicleFinanceSummary";

export { VehicleFinanceSummary };
