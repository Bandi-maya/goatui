"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconPlus, IconChevronDown, IconCheck } from "../lib/sections";

export type TransactionType = "buy" | "sell" | "dividend" | "deposit";

export interface TransactionRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  type: TransactionType;
  title: string;
  date: string;
  /** Signed amount; positive renders as credit. */
  amount: number;
  currency?: string;
}

const TYPE_STYLE: Record<TransactionType, { icon: React.ReactNode; ring: string; label: string }> = {
  buy: { icon: <IconPlus size={14} />, ring: "bg-primary/10 text-primary", label: "Buy" },
  sell: { icon: <IconChevronDown size={14} />, ring: "bg-destructive/10 text-destructive", label: "Sell" },
  dividend: { icon: <IconCheck size={14} />, ring: "bg-success/10 text-success", label: "Dividend" },
  deposit: { icon: <IconPlus size={14} />, ring: "bg-muted text-muted-foreground", label: "Deposit" },
};

/** One transaction-history row: typed icon, title, date and a signed amount. */
const TransactionRow = React.forwardRef<HTMLElement, TransactionRowProps>(
  ({ className, "aria-label": ariaLabel, type, title, date, amount, currency = "$", ...props }, ref) => {
    const t = TYPE_STYLE[type];
    const credit = amount >= 0;
    return (
      <article ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <span aria-hidden className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full", t.ring)}>
            {t.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{title}</p>
            <p className="text-xs text-muted-foreground">{t.label} · {date}</p>
          </div>
          <p className={cn("shrink-0 text-sm font-semibold tabular-nums", credit ? "text-success" : "text-foreground")}>
            {credit ? "+" : "−"}{currency}{Math.abs(amount).toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
      </article>
    );
  }
);
TransactionRow.displayName = "TransactionRow";

export { TransactionRow };
