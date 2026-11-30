"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { PlusIcon } from "../lib/select-shared";

export interface CartLineItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  /** Chosen modifiers, e.g. ["Extra cheese", "No onion"]. */
  modifiers?: string[];
  /** Unit price line, e.g. "$12.50". */
  price?: string;
  quantity?: number;
  onQuantityChange?: (quantity: number) => void;
  onRemove?: () => void;
}

/** Cart line item: a dish in the cart with modifiers and a quantity stepper. */
export const CartLineItem = React.forwardRef<HTMLDivElement, CartLineItemProps>(function CartLineItem(
  { className, name, modifiers, price, quantity = 1, onQuantityChange, onRemove, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 rounded-xl border border-border bg-card p-3.5 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        {modifiers && modifiers.length > 0 && <p className="mt-0.5 text-xs text-muted-foreground">{modifiers.join(", ")}</p>}
        {onRemove && (
          <button type="button" onClick={onRemove} className={cn("mt-1 rounded text-xs font-medium text-destructive", FOCUS_RING)}>
            Remove
          </button>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${name ?? "item"} quantity`}
          disabled={quantity <= 1}
          onClick={() => onQuantityChange?.(quantity - 1)}
          className={cn("flex size-6 items-center justify-center rounded-full border border-border text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
        >
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M1 5h8" /></svg>
        </button>
        <span aria-live="polite" className="w-4 text-center text-sm font-semibold tabular-nums text-foreground">{quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${name ?? "item"} quantity`}
          onClick={() => onQuantityChange?.(quantity + 1)}
          className={cn("flex size-6 items-center justify-center rounded-full border border-border text-foreground transition-colors motion-reduce:transition-none", FOCUS_RING)}
        >
          <PlusIcon size={10} />
        </button>
      </div>
      {price && <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</p>}
    </div>
  );
});
