"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface QuoteLineRowProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  description: string;
  quantity: number;
  /** Unit price in whole currency units. */
  unitPrice: number;
  /** Discount percent 0 to 100. */
  discount?: number;
  currency?: string;
  onQuantityChange: (next: number) => void;
  onRemove?: () => void;
}

/** Quote line with a quantity stepper and a computed line total. */
export const QuoteLineRow = React.forwardRef<HTMLDivElement, QuoteLineRowProps>(
  ({ description, quantity, unitPrice, discount = 0, currency = "USD", onQuantityChange, onRemove, className, label, ...props }, ref) => {
    const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency }).format(n);
    const total = quantity * unitPrice * (1 - Math.min(100, Math.max(0, discount)) / 100);
    const step = "grid h-6 w-6 appearance-none place-items-center rounded-md border border-border bg-transparent p-0 text-sm text-foreground transition-transform active:scale-90 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 motion-reduce:active:scale-100";
    return (
      <div ref={ref} role="listitem" aria-label={label ?? description} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
        <div className="grid min-w-0 flex-1 gap-0.5">
          <span className="truncate text-sm font-medium text-foreground">{description}</span>
          <span className="text-xs text-muted-foreground">{money(unitPrice)} each{discount > 0 ? `, ${discount}% off` : ""}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" aria-label={`Decrease ${description}`} disabled={quantity <= 1} onClick={() => onQuantityChange(quantity - 1)} className={step}>-</button>
          <span aria-live="polite" className="w-6 text-center text-sm tabular-nums text-foreground">{quantity}</span>
          <button type="button" aria-label={`Increase ${description}`} onClick={() => onQuantityChange(quantity + 1)} className={step}>+</button>
        </div>
        <span className="w-20 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{money(total)}</span>
        {onRemove && <button type="button" aria-label={`Remove ${description}`} onClick={onRemove} className="grid h-6 w-6 shrink-0 appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><XIcon className="h-3.5 w-3.5" /></button>}
      </div>
    );
  },
);
QuoteLineRow.displayName = "QuoteLineRow";
