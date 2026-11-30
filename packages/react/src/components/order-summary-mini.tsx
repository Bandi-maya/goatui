"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cents, fmtMoney } from "../lib/event-utils";

export interface OrderTicketItem {
  label: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderFee {
  label: string;
  amount: number;
}

export interface OrderSummaryMiniProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  items: readonly OrderTicketItem[];
  fees?: readonly OrderFee[];
  /** Discount as a positive number. */
  discount?: number;
  currency?: string;
}

/** Compact order summary: ticket lines, fees, discount and a total, all added up in cents. */
const OrderSummaryMini = React.forwardRef<HTMLDListElement, OrderSummaryMiniProps>(({ items, fees = [], discount = 0, currency = "$", className, ...props }, ref) => {
  const sub = items.reduce((t, i) => t + i.quantity * cents(i.unitPrice), 0);
  const feeTotal = fees.reduce((t, f) => t + cents(f.amount), 0);
  const total = Math.max(0, sub + feeTotal - cents(discount));
  const row = "flex justify-between py-0.5";
  return (
    <dl ref={ref} className={cn("m-0 w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-sm text-card-foreground", className)} {...props}>
      {items.map((i) => <div key={i.label} className={row}><dt className="text-muted-foreground">{i.quantity} × {i.label}</dt><dd className="m-0 tabular-nums">{fmtMoney((i.quantity * cents(i.unitPrice)) / 100, currency)}</dd></div>)}
      {fees.map((f) => <div key={f.label} className={row}><dt className="text-muted-foreground">{f.label}</dt><dd className="m-0 tabular-nums">{fmtMoney(f.amount, currency)}</dd></div>)}
      {discount > 0 ? <div className={row}><dt className="text-muted-foreground">Discount</dt><dd className="m-0 tabular-nums">{fmtMoney(-discount, currency)}</dd></div> : null}
      <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold"><dt>Total</dt><dd className="m-0 tabular-nums">{fmtMoney(total / 100, currency)}</dd></div>
    </dl>
  );
});
OrderSummaryMini.displayName = "OrderSummaryMini";

export { OrderSummaryMini };
