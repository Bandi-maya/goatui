"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ItemPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name, for example Shirt, wash and press. */
  item: string;
  /** Price per item. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Items in the order. */
  quantity: number;
}

/** A price per item row. The item, the price each, and the line in words (3 x 4.50, 13.50 in total). Display only, nothing is charged. */
const ItemPriceRow = React.forwardRef<HTMLDivElement, ItemPriceRowProps>(({ item, price, currency = "", quantity, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-baseline justify-between gap-x-3 rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <div className="min-w-[8rem]"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-xs text-muted-foreground">{currency}{price.toFixed(2)} each</p></div>
    <p className="text-xs font-semibold text-foreground">{quantity} x {currency}{price.toFixed(2)}, {currency}{(quantity * price).toFixed(2)} in total</p>
  </div>
));
ItemPriceRow.displayName = "ItemPriceRow";

export { ItemPriceRow };
