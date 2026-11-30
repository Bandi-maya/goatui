"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineDealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items bought. */
  bought: number;
  /** Items in the deal. */
  dealQty: number;
  /** Price for a full deal. */
  dealPrice: number;
  /** Price for one item outside the deal. */
  unit: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A multi-buy deal row. One block per item, grouped by the deal size with a dashed outline on the items outside a full deal, and a line in words (3 for $5.00 applies, total $5.00, saves $1.00, or 2 bought at $2.00, 1 short of the 3 for $5.00 deal, total $4.00). Prices are props from the stall, nothing is charged. */
const ProducelineDealRow = React.forwardRef<HTMLDivElement, ProducelineDealRowProps>(({ bought, dealQty, dealPrice, unit, currency = "$", className, ...props }, ref) => {
  const deals = Math.floor(bought / dealQty);
  const rest = bought - deals * dealQty;
  const total = deals * dealPrice + rest * unit;
  const saves = bought * unit - total;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: bought }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-md border-2 border-foreground", i < deals * dealQty ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{deals > 0 ? `${dealQty} for ${money(dealPrice, currency)} applies${deals > 1 ? ` ${deals} times` : ""}, total ${money(total, currency)}, saves ${money(saves, currency)}` : `${bought} bought at ${money(unit, currency)}, ${dealQty - bought} short of the ${dealQty} for ${money(dealPrice, currency)} deal, total ${money(total, currency)}`}</p>
    </div>
  );
});
ProducelineDealRow.displayName = "ProducelineDealRow";

export { ProducelineDealRow };
