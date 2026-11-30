"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopPricesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items on the price board. */
  items: TuckshopItem[];
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

export interface TuckshopItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Price of the item. */
  price: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price board row. A ruled board with a line for each item, the name at the left and the price at the right, and a line in words (Prices 4 items, $0.50 to $2.50). Prices are props from the desk, nothing is advised. */
const TuckshopPricesRow = React.forwardRef<HTMLDivElement, TuckshopPricesRowProps>(({ items, currency = "$", className, ...props }, ref) => {
  const lo = Math.min(...items.map((i) => i.price));
  const hi = Math.max(...items.map((i) => i.price));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{items.map((i) => (<li key={i.id} className="flex justify-between border-b-2 border-foreground py-1 text-xs font-bold tabular-nums text-foreground"><span>{i.label}</span><span>{money(i.price, currency)}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{items.length === 0 ? "Prices none listed" : `Prices ${plural(items.length, "item")}, ${money(lo, currency)} to ${money(hi, currency)}`}</p>
    </div>
  );
});
TuckshopPricesRow.displayName = "TuckshopPricesRow";

export { TuckshopPricesRow };
