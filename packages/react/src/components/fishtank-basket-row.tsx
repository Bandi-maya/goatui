"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankBasketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines in the sale. */
  lines: FishtankLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface FishtankLine {
  id: string;
  /** Item as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A sale basket row. One line per item with its count and price and a line in words (3 lines, 7 items, $41.50). The total is each price times its count. Prices and counts are props from the counter, nothing is charged. */
const FishtankBasketRow = React.forwardRef<HTMLDivElement, FishtankBasketRowProps>(({ lines, currency = "$", className, ...props }, ref) => {
  const items = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{lines.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 rounded-md border-2 border-border px-2 py-1 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(lines.length, "line")}, ${plural(items, "item")}, ${money(total, currency)}`}</p>
    </div>
  );
});
FishtankBasketRow.displayName = "FishtankBasketRow";

export { FishtankBasketRow };
