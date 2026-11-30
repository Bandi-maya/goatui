"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownLeftIcon, ArrowUpRightIcon } from "../lib/icons";

export interface FinanceTransaction {
  id: string;
  merchant: string;
  category?: string;
  /** Signed amount: negative = money out. */
  amount: number;
  dateLabel: string;
  /** Monogram for the tile, e.g. "Sw". */
  monogram?: string;
  tint?: string;
}

export interface FinanceTransactionListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  transactions?: FinanceTransaction[];
  currency?: string;
  onOpen?: (id: string) => void;
}

const DEFAULT_TRANSACTIONS: FinanceTransaction[] = [
  { id: "t1", merchant: "Swiggy", category: "Food", amount: -18.4, dateLabel: "Today, 1:22 PM", monogram: "Sw", tint: "hsl(16 65% 88%)" },
  { id: "t2", merchant: "Salary", category: "Income", amount: 3200, dateLabel: "Today, 9:00 AM", monogram: "AC", tint: "hsl(160 60% 86%)" },
  { id: "t3", merchant: "Uber", category: "Transport", amount: -12.9, dateLabel: "Yesterday", monogram: "Ub", tint: "hsl(240 8% 86%)" },
  { id: "t4", merchant: "Netflix", category: "Fun", amount: -15.49, dateLabel: "Yesterday", monogram: "Nf", tint: "hsl(221 60% 90%)" },
];

/** Grouped transaction list with direction arrows and signed amounts. */
const FinanceTransactionList = React.forwardRef<HTMLDivElement, FinanceTransactionListProps>(
  ({ transactions = DEFAULT_TRANSACTIONS, currency = "$", onOpen, className, ...props }, ref) => {
    const groups = React.useMemo(() => {
      const map = new Map<string, FinanceTransaction[]>();
      for (const t of transactions) {
        const key = t.dateLabel.split(",")[0];
        map.set(key, [...(map.get(key) ?? []), t]);
      }
      return [...map.entries()];
    }, [transactions]);

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <h3 className="border-b border-border px-5 py-4 text-base font-bold">Transactions</h3>
        {groups.map(([day, items]) => (
          <div key={day}>
            <p className="px-5 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{day}</p>
            <ul className="divide-y divide-border">
              {items.map((t) => {
                const income = t.amount >= 0;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onOpen?.(t.id)}
                      className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold" style={{ backgroundColor: t.tint ?? "hsl(240 10% 90%)" }}>
                        {t.monogram ?? t.merchant.slice(0, 2)}
                        <span className={cn("absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-card", income ? "bg-success text-card" : "bg-muted-foreground text-card")}>
                          {income ? <ArrowDownLeftIcon className="h-2.5 w-2.5" /> : <ArrowUpRightIcon className="h-2.5 w-2.5" />}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{t.merchant}</span>
                        <span className="text-xs text-muted-foreground">
                          {t.category} · {t.dateLabel}
                        </span>
                      </span>
                      <span className={cn("text-sm font-bold tabular-nums", income ? "text-success" : "text-foreground")}>
                        {income ? "+" : "−"}
                        {currency}
                        {Math.abs(t.amount).toFixed(2)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  }
);
FinanceTransactionList.displayName = "FinanceTransactionList";

export { FinanceTransactionList };
