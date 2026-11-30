"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LedgerLine {
  label: string;
  amount: number;
}

export interface LedgerTotalsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: LedgerLine[];
  formatAmount?: (amount: number) => string;
  labelHeader?: string;
  amountHeader?: string;
}

const DEMO_LINES: LedgerLine[] = [
  { label: "Component sales", amount: 84200 },
  { label: "Sponsorships", amount: 12000 },
  { label: "Infra (Vercel + CDN)", amount: -9840 },
  { label: "Contractor - icons", amount: -15000 },
  { label: "Domain + email", amount: -1240 },
];

const inr0 = (n: number) => n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** Finance ledger with computed income, spend and net totals in the footer. */
const LedgerTotalsTable = React.forwardRef<HTMLDivElement, LedgerTotalsTableProps>(
  ({ lines = DEMO_LINES, formatAmount = inr0, labelHeader = "Line", amountHeader = "Amount", className, ...props }, ref) => {
    const net = lines.reduce((a, r) => a + r.amount, 0);
    const income = lines.filter((r) => r.amount > 0).reduce((a, r) => a + r.amount, 0);
    const spend = lines.filter((r) => r.amount < 0).reduce((a, r) => a + r.amount, 0);
    const fmt = (n: number) => (n < 0 ? "−" + formatAmount(-n) : formatAmount(n));
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2.5">{labelHeader}</th>
              <th className="px-3 py-2.5 text-right">{amountHeader}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {lines.map((r) => (
              <tr key={r.label} className="transition-colors hover:bg-muted/40">
                <td className="px-3 py-2.5 text-foreground">{r.label}</td>
                <td className={cn("px-3 py-2.5 text-right tabular-nums text-foreground", r.amount < 0 && "text-destructive")}>{fmt(r.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-border">
            <tr>
              <td className="px-3 py-2 text-[12px] text-muted-foreground">Income</td>
              <td className="px-3 py-2 text-right text-[12px] tabular-nums text-muted-foreground">{formatAmount(income)}</td>
            </tr>
            <tr>
              <td className="px-3 py-2 text-[12px] text-muted-foreground">Spend</td>
              <td className="px-3 py-2 text-right text-[12px] tabular-nums text-destructive">{fmt(spend)}</td>
            </tr>
            <tr className="bg-muted/40">
              <td className="px-3 py-2.5 text-[13px] font-bold text-foreground">Net</td>
              <td className="px-3 py-2.5 text-right text-[13px] font-bold tabular-nums text-foreground">{formatAmount(net)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  }
);
LedgerTotalsTable.displayName = "LedgerTotalsTable";

export { LedgerTotalsTable };
