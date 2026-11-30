"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipTradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price of the record. */
  price: number;
  /** Trade credit offered. */
  credit: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A trade credit row. Two bars, the price and the credit, and a line in words (Price $24.00, trade credit $15.00, $9.00 to pay, or Price $24.00, trade credit $30.00, credit covers, $6.00 left). Amounts are props from the counter, nothing is charged. */
const CrateflipTradeRow = React.forwardRef<HTMLDivElement, CrateflipTradeRowProps>(({ price, credit, currency = "$", className, ...props }, ref) => {
  const covers = credit >= price;
  const top = Math.max(price, credit, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3"><span className="w-14 text-xs font-semibold text-foreground">Price</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(price / top) * 70}%` }} /></div>
        <div className="flex items-center gap-3"><span className="w-14 text-xs font-semibold text-foreground">Credit</span><span className="h-3 rounded-md border-2 border-foreground bg-card" style={{ width: `${(credit / top) * 70}%`, minWidth: "0.25rem" }} /></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{covers ? `Price ${money(price, currency)}, trade credit ${money(credit, currency)}, credit covers, ${money(credit - price, currency)} left` : `Price ${money(price, currency)}, trade credit ${money(credit, currency)}, ${money(price - credit, currency)} to pay`}</p>
    </div>
  );
});
CrateflipTradeRow.displayName = "CrateflipTradeRow";

export { CrateflipTradeRow };
