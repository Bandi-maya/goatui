"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SuppliesCartTotalRowProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: number;
  subtotal?: number;
  shipping?: number;
  currency?: string;
  onCheckout?: () => void;
}

/** Shopping cart for supplies total row: subtotal, shipping, grand total, checkout. */
export const SuppliesCartTotalRow = React.forwardRef<HTMLDivElement, SuppliesCartTotalRowProps>(function SuppliesCartTotalRow(
  { className, items = 4, subtotal = 42.5, shipping = 4.99, currency = "$", onCheckout, ...props }, ref
) {
  const total = subtotal + shipping;
  const fmt = (n: number) => `${currency}${n.toFixed(2)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">Supplies cart <span className="font-normal text-muted-foreground">({items} items)</span></p>
      <dl className="mt-2 space-y-1 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="tabular-nums text-foreground">{fmt(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="tabular-nums text-foreground">{shipping === 0 ? "Free" : fmt(shipping)}</dd>
        </div>
        <div className="mt-1 flex justify-between gap-2 border-t border-border pt-1.5">
          <dt className="font-semibold text-foreground">Total</dt>
          <dd className="font-semibold tabular-nums text-foreground">{fmt(total)}</dd>
        </div>
      </dl>
      <button type="button" onClick={onCheckout} className={cn("mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
        Checkout supplies
      </button>
    </div>
  );
});
