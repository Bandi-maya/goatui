"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  /** Preformatted line total, e.g. "₹498". */
  price?: string;
  customizations?: string[];
  veg?: boolean;
}

export interface OrderItemsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  items?: OrderItem[];
  /** Preformatted grand total. */
  total?: string;
}

/** Food-delivery order items: dish rows with quantities, customizations and prices. */
export const OrderItemsList = React.forwardRef<HTMLDivElement, OrderItemsListProps>(function OrderItemsList(
  { className, title = "Your order", items = [], total, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 divide-y divide-border">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 text-xs font-bold tabular-nums text-foreground">{item.quantity}x</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground break-words">
                {item.veg != null && (
                  <span aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"} className={cn("me-1.5 inline-block size-2.5 rounded-sm border-2", item.veg ? "border-success" : "border-destructive")} />
                )}
                {item.name}
              </p>
              {item.customizations && item.customizations.length > 0 && (
                <p className="text-xs text-muted-foreground">{item.customizations.join(", ")}</p>
              )}
            </div>
            {item.price && <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{item.price}</span>}
          </li>
        ))}
      </ul>
      {total && (
        <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
          <span className="text-sm font-semibold text-foreground">Total</span>
          <span className="text-base font-bold tabular-nums text-foreground">{total}</span>
        </div>
      )}
    </div>
  );
});
