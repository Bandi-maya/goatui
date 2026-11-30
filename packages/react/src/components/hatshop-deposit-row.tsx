"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopDepositRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deposit paid so far. */
  paid: number;
  /** Price of the hat. */
  price: number;
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A hat deposit row. A bar filled in step with the deposit paid against the price and the two amounts over it, and a line in words (Deposit $40.00 of $120.00 paid, $80.00 to pay, or Deposit paid in full). Amounts are props from the desk, nothing is charged here. */
const HatshopDepositRow = React.forwardRef<HTMLDivElement, HatshopDepositRowProps>(({ paid, price, currency = "$", className, ...props }, ref) => {
  const p = Math.min(paid, price);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-baseline justify-between text-foreground"><span className="text-lg font-bold tabular-nums">{money(p, currency)}</span><span className="text-xs font-semibold tabular-nums">{`of ${money(price, currency)}`}</span></div>
      <span aria-hidden className="relative mt-1 block h-3 rounded-md border-2 border-foreground"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${price > 0 ? (p / price) * 100 : 0}%` }} /></span>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p >= price ? "Deposit paid in full" : `Deposit ${money(p, currency)} of ${money(price, currency)} paid, ${money(price - p, currency)} to pay`}</p>
    </div>
  );
});
HatshopDepositRow.displayName = "HatshopDepositRow";

export { HatshopDepositRow };
