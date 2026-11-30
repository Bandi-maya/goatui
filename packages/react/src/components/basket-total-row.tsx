"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketTotalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Items in the basket. */
  items: number;
  subtotal: number;
  /** Money taken off by discounts. */
  discount?: number;
  /** Smallest order the stall takes. */
  minimum?: number;
  currency?: string;
}

/** A basket total row. Item count, subtotal, savings and the total, and a line in words about the minimum order (Add $4.50 more to order, or Minimum met). Nothing is charged here. */
const BasketTotalRow = React.forwardRef<HTMLDivElement, BasketTotalRowProps>(({ items, subtotal, discount = 0, minimum, currency = "$", className, ...props }, ref) => {
  const total = Math.max(0, subtotal - discount);
  const m = (n: number) => `${currency}${n.toFixed(2)}`;
  const short = minimum !== undefined && total < minimum;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-sm tabular-nums">
        <dt className="text-muted-foreground">{items} {items === 1 ? "item" : "items"}</dt><dd className="text-foreground">{m(subtotal)}</dd>
        {discount > 0 && (<><dt className="text-muted-foreground">Savings</dt><dd className="text-foreground">-{m(discount)}</dd></>)}
        <dt className="border-t border-border pt-1 font-semibold text-foreground">Total</dt><dd className="border-t border-border pt-1 text-base font-semibold text-foreground">{m(total)}</dd>
      </dl>
      {minimum !== undefined && <p role="status" className={cn("mt-2 rounded-md border px-2 py-1 text-xs font-semibold text-foreground", short ? "border-dashed border-foreground" : "border-border bg-muted")}>{short ? `Add ${m(minimum - total)} more to order` : "Minimum met"}</p>}
    </div>
  );
});
BasketTotalRow.displayName = "BasketTotalRow";

export { BasketTotalRow };
