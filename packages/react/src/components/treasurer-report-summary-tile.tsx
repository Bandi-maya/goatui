"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TreasurerReportSummaryTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  period?: string;
  cashOnHand?: number;
  monthIncome?: number;
  monthExpense?: number;
  monthsOfRunway?: number;
}

const fmt = (n: number) => n.toLocaleString("en-IN");

/** Treasurer report summary tile: cash, month income and spend, and months of runway. */
export const TreasurerReportSummaryTile = React.forwardRef<HTMLDivElement, TreasurerReportSummaryTileProps>(function TreasurerReportSummaryTile(
  { className, period = "October", cashOnHand = 1840000, monthIncome = 420000, monthExpense = 365000, monthsOfRunway = 7, ...props }, ref
) {
  const net = monthIncome - monthExpense;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Treasurer report, {period}</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{fmt(cashOnHand)}</p>
      <dl className="mt-2 space-y-1 text-xs">
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Income</dt><dd className="font-medium tabular-nums text-foreground">{fmt(monthIncome)}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Expenses</dt><dd className="font-medium tabular-nums text-foreground">{fmt(monthExpense)}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Net</dt><dd className={cn("font-semibold tabular-nums", net >= 0 ? "text-success" : "text-destructive")}>{net >= 0 ? "+" : "\u2212"}{fmt(Math.abs(net))}</dd></div>
      </dl>
      <p className="mt-2 text-xs text-muted-foreground"><span className="font-semibold tabular-nums text-foreground">{monthsOfRunway}</span> months of runway</p>
    </div>
  );
});
