"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DivePriceLine {
  label: string;
  amount: number;
}

export interface DivePriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price lines, for example two boat dives and gear hire. */
  lines: DivePriceLine[];
  /** Deposit amount. */
  deposit: number;
  /** Whether the deposit is paid. */
  depositPaid: boolean;
  /** Balance due text, for example On the boat. */
  balanceDue?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price and deposit row. Each price line with its amount, the total, and the deposit state in words (Deposit paid, $50.00, Deposit due now, $50.00) with a mark when paid. The balance and when it is due are written out. Amounts are props, nothing is charged. */
const DivePriceRow = React.forwardRef<HTMLDivElement, DivePriceRowProps>(({ lines, deposit, depositPaid, balanceDue, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((a, l) => a + l.amount, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", depositPaid ? "border-success" : "border-border", className)} {...props}>
      <dl className="flex flex-col gap-0.5 text-xs">{lines.map((l, i) => <div key={`${l.label}-${i}`} className="flex justify-between gap-3"><dt className="min-w-0 break-words text-muted-foreground">{l.label}</dt><dd className="shrink-0 font-semibold text-foreground">{money(l.amount, currency)}</dd></div>)}<div className="flex justify-between gap-3 border-t-2 border-border pt-1"><dt className="font-semibold text-foreground">Total</dt><dd className="font-semibold text-foreground">{money(total, currency)}</dd></div></dl>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{depositPaid && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{depositPaid ? `Deposit paid, ${money(deposit, currency)}` : `Deposit due now, ${money(deposit, currency)}`}</p>
      <p className="text-xs text-muted-foreground">Balance {money(Math.max(total - deposit, 0), currency)}{balanceDue ? `, ${balanceDue}` : ""}</p>
    </div>
  );
});
DivePriceRow.displayName = "DivePriceRow";

export { DivePriceRow };
