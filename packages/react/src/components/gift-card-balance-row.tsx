"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GiftCardBalanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Card label, for example Card ending 4821. */
  card: string;
  /** Balance on the card. */
  balance: number;
  /** Order total to pay. Hides the cover line when omitted. */
  orderTotal?: number;
  /** Expiry text. */
  expires?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A gift card balance row. Card label and balance, and against the order total either Covers the order (with what is left on the card) or what is still to pay. The balance and total are props, nothing is charged. */
const GiftCardBalanceRow = React.forwardRef<HTMLDivElement, GiftCardBalanceRowProps>(({ card, balance, orderTotal, expires, currency = "$", className, ...props }, ref) => {
  const covers = orderTotal !== undefined && balance >= orderTotal;
  const short = orderTotal !== undefined && !covers;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", covers ? "border-success" : short ? "border-warning" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{card}</p><p className="text-sm font-semibold text-foreground">{money(balance, currency)}</p></div>
      {orderTotal !== undefined && <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{covers && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{covers ? `Covers the order, ${money(balance - orderTotal, currency)} left on the card` : `Does not cover the order, ${money(orderTotal - balance, currency)} still to pay`}</p>}
      {expires && <p className="text-xs text-muted-foreground">{expires}</p>}
    </div>
  );
});
GiftCardBalanceRow.displayName = "GiftCardBalanceRow";

export { GiftCardBalanceRow };
