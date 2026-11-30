"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface CartLineItemRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  src: string;
  /** Option text such as "Sand, M". */
  options?: string;
  /** Unit price. */
  price: number;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  maxQuantity?: number;
  /** True after remove. Row shows the undo state. */
  removed?: boolean;
  onRemove: () => void;
  onUndo: () => void;
  currency?: string;
  locale?: string;
}

/** Cart line with quantity stepper, line total and a remove that turns into an undo row. */
export const CartLineItemRow = React.forwardRef<HTMLDivElement, CartLineItemRowProps>(({ name, src, options, price, quantity, onQuantityChange, maxQuantity = 10, removed, onRemove, onUndo, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const btn = "h-7 w-7 appearance-none border-0 bg-transparent p-0 text-sm font-semibold text-foreground hover:bg-muted active:scale-90 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:active:scale-100";
  if (removed) {
    return <div ref={ref} role="status" className={cn("box-border flex w-full max-w-xl items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card px-3 py-4 text-sm", className)} {...props}><span className="truncate text-muted-foreground">{name} removed</span><button type="button" onClick={onUndo} className="shrink-0 appearance-none border-0 bg-transparent p-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">Undo</button></div>;
  }
  return (
    <div ref={ref} role="group" aria-label={label ?? name} className={cn("box-border flex w-full max-w-xl gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <img src={src} alt="" className="block h-16 w-16 shrink-0 rounded-lg border border-border bg-muted object-cover" />
      <div className="grid min-w-0 flex-1 content-between gap-1">
        <div className="flex items-start justify-between gap-2"><div className="grid min-w-0"><span className="truncate text-sm font-semibold text-foreground">{name}</span>{options && <span className="truncate text-xs text-muted-foreground">{options}</span>}</div><span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{money(price * quantity, currency, locale)}</span></div>
        <div className="flex items-center justify-between gap-2">
          <div role="group" aria-label="Quantity" className="flex items-center overflow-hidden rounded-md border border-border"><button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onQuantityChange(quantity - 1)} className={btn}>-</button><span aria-live="polite" className="w-7 text-center text-xs font-semibold tabular-nums text-foreground">{quantity}</span><button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity} onClick={() => onQuantityChange(quantity + 1)} className={btn}>+</button></div>
          <button type="button" onClick={onRemove} aria-label={`Remove ${name}`} className="appearance-none border-0 bg-transparent p-1 text-xs font-medium text-muted-foreground hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">Remove</button>
        </div>
      </div>
    </div>
  );
});
CartLineItemRow.displayName = "CartLineItemRow";
