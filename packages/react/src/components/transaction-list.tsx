"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Transaction {
  id: string;
  merchant: string;
  category?: string;
  /** Positive is money in, negative is money out. */
  amount: number;
  date: string;
  pending?: boolean;
}

export interface TransactionListProps extends React.HTMLAttributes<HTMLDivElement> {
  transactions: readonly Transaction[];
  /** ISO currency code. */
  currency?: string;
  locale?: string;
}

/** Transactions grouped by date with a signed running total per day. Income reads with a plus sign, pending rows are tagged. */
const TransactionList = React.forwardRef<HTMLDivElement, TransactionListProps>(({ transactions, currency = "USD", locale = "en-US", className, ...props }, ref) => {
  const fmt = new Intl.NumberFormat(locale, { style: "currency", currency });
  const days: [string, Transaction[]][] = [];
  for (const t of transactions) { const d = days.find((x) => x[0] === t.date); if (d) d[1].push(t); else days.push([t.date, [t]]); }
  return (
    <div ref={ref} className={cn("flex flex-col gap-4", className)} {...props}>
      {days.map(([date, list]) => {
        const net = list.reduce((s, t) => s + t.amount, 0);
        return (
          <section key={date} aria-label={date}>
            <div className="mb-1 flex items-center justify-between px-1 text-xs text-muted-foreground"><h3 className="font-medium uppercase tracking-wide">{date}</h3><span className="tabular-nums">{net > 0 ? "+" : ""}{fmt.format(net)}</span></div>
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {list.map((t) => (
                <li key={t.id} className="flex min-h-12 items-center gap-3 px-3 py-2">
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{t.merchant}</span><span className="block truncate text-xs text-muted-foreground">{t.category}{t.pending && <span className="ml-2 rounded-sm border border-border px-1 text-[11px]">Pending</span>}</span></span>
                  <span className={cn("shrink-0 text-sm tabular-nums", t.amount > 0 ? "font-semibold text-foreground" : "text-foreground", t.pending && "text-muted-foreground")}>{t.amount > 0 ? "+" : ""}{fmt.format(t.amount)}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
});
TransactionList.displayName = "TransactionList";

export { TransactionList };
