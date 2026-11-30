"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface SavedForLaterRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  src: string;
  options?: string;
  price: number;
  /** Item is out of stock now. Move to cart is disabled. */
  outOfStock?: boolean;
  /** Price change since saving, in percent. Negative is a drop. */
  priceChangePct?: number;
  onMoveToCart: () => void;
  onDelete: () => void;
  currency?: string;
  locale?: string;
}

/** Saved item with move to cart and delete, a stock note and a price drop note. */
export const SavedForLaterRow = React.forwardRef<HTMLDivElement, SavedForLaterRowProps>(({ name, src, options, price, outOfStock, priceChangePct, onMoveToCart, onDelete, currency = "USD", locale = "en-US", className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? name} className={cn("box-border flex w-full max-w-xl items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <img src={src} alt="" className={cn("block h-14 w-14 shrink-0 rounded-lg border border-border bg-muted object-cover", outOfStock && "opacity-50")} />
    <div className="grid min-w-0 flex-1 gap-0.5">
      <span className="truncate text-sm font-semibold text-foreground">{name}</span>
      {options && <span className="truncate text-xs text-muted-foreground">{options}</span>}
      <span className="flex flex-wrap items-center gap-2 text-xs"><span className="font-semibold tabular-nums text-foreground">{money(price, currency, locale)}</span>{outOfStock ? <span className="text-destructive">Out of stock</span> : priceChangePct !== undefined && priceChangePct < 0 && <span className="text-success">Price dropped {Math.abs(Math.round(priceChangePct))}%</span>}</span>
    </div>
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button type="button" disabled={outOfStock} onClick={onMoveToCart} className="h-8 appearance-none rounded-md border border-border bg-transparent px-2.5 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Move to cart</button>
      <button type="button" onClick={onDelete} aria-label={`Delete ${name}`} className="appearance-none border-0 bg-transparent p-0.5 text-xs text-muted-foreground hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">Delete</button>
    </div>
  </div>
));
SavedForLaterRow.displayName = "SavedForLaterRow";
