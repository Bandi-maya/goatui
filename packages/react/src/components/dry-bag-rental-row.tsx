"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DryBagRentalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bag size in litres. */
  litres: number;
  /** Price per bag. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Bags in stock. */
  stock: number;
  /** Controlled quantity. */
  quantity?: number;
  /** Initial quantity when uncontrolled. */
  defaultQuantity?: number;
  /** Called when the quantity changes. */
  onQuantityChange?: (quantity: number) => void;
}

/** A dry bag rental row. Size and price per bag, a quantity stepper with Remove one and Add one buttons that stop at zero and the stock, and the line total in words. Controlled or uncontrolled. */
const DryBagRentalRow = React.forwardRef<HTMLDivElement, DryBagRentalRowProps>(({ litres, price, currency = "", stock, quantity, defaultQuantity = 0, onQuantityChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultQuantity);
  const q = quantity ?? inner;
  const set = (n: number) => { const v = Math.max(0, Math.min(stock, n)); if (quantity === undefined) setInner(v); onQuantityChange?.(v); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", q > 0 ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[8rem] flex-1"><p className="text-sm font-semibold text-foreground">{litres} L dry bag</p><p className="text-xs text-muted-foreground">{currency}{price.toFixed(2)} each, {stock} in stock</p><p className="mt-0.5 text-xs font-semibold text-foreground">{q > 0 ? `${q} ${q === 1 ? "bag" : "bags"}, ${currency}${(q * price).toFixed(2)}` : "None selected"}</p></div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Remove one" disabled={q <= 0} onClick={() => set(q - 1)} className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button>
        <span aria-live="polite" className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{q}</span>
        <button type="button" aria-label="Add one" disabled={q >= stock} onClick={() => set(q + 1)} className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button>
      </div>
    </div>
  );
});
DryBagRentalRow.displayName = "DryBagRentalRow";

export { DryBagRentalRow };
