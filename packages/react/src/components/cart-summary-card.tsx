"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CartItem {
  id: string | number;
  name: string;
  /** Unit price in the currency minor or major units; formatting is up to formatPrice. */
  price: number;
  qty: number;
}

export interface CartSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  items?: readonly CartItem[];
  defaultItems?: readonly CartItem[];
  onItemsChange?: (items: CartItem[]) => void;
  /** Flat shipping fee. Default 149. */
  shippingFee?: number;
  /** Subtotal above which shipping is free. Default 4000. */
  freeShippingAbove?: number;
  formatPrice?: (n: number) => string;
  minQty?: number;
  maxQty?: number;
  checkoutLabel?: string;
  onCheckout?: () => void;
  emptyText?: string;
}

/** A cart with quantity steppers, per-line remove, shipping rule and a live total. */
const CartSummaryCard = React.forwardRef<HTMLDivElement, CartSummaryCardProps>(
  (
    {
      title = "Your cart",
      items,
      defaultItems = [],
      onItemsChange,
      shippingFee = 149,
      freeShippingAbove = 4000,
      formatPrice = (n) => String(n),
      minQty = 1,
      maxQty = 9,
      checkoutLabel = "Checkout",
      onCheckout,
      emptyText = "Cart is empty.",
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<CartItem[]>([...defaultItems]);
    const list = items ? [...items] : inner;
    const update = (next: CartItem[]) => {
      if (!items) setInner(next);
      onItemsChange?.(next);
    };
    const sub = list.reduce((s, i) => s + i.price * i.qty, 0);
    const ship = sub === 0 ? 0 : sub > freeShippingAbove ? 0 : shippingFee;
    const setQty = (id: string | number, d: number) =>
      update(list.map((i) => (i.id === id ? { ...i, qty: Math.max(minQty, Math.min(maxQty, i.qty + d)) } : i)));
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-baseline justify-between">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <span className="text-xs text-muted-foreground">{list.length} items</span>
        </header>
        <ul className="mt-2 space-y-1">
          {list.map((i) => (
            <li key={i.id} className="flex items-center gap-2.5 rounded-lg p-1.5">
              <span aria-hidden="true" className="h-9 w-9 shrink-0 rounded-md bg-muted" />
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-xs font-semibold text-foreground">{i.name}</strong>
                <span className="text-[11px] tabular-nums text-muted-foreground">{formatPrice(i.price)}</span>
              </div>
              <div className="flex items-center rounded-full border border-border">
                <button
                  type="button"
                  aria-label={"Less " + i.name}
                  disabled={i.qty <= minQty}
                  onClick={() => setQty(i.id, -1)}
                  className="flex h-11 w-9 items-center justify-center text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  −
                </button>
                <b className="w-5 text-center text-xs tabular-nums text-foreground">{i.qty}</b>
                <button
                  type="button"
                  aria-label={"More " + i.name}
                  disabled={i.qty >= maxQty}
                  onClick={() => setQty(i.id, 1)}
                  className="flex h-11 w-9 items-center justify-center text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                aria-label={"Remove " + i.name}
                onClick={() => update(list.filter((x) => x.id !== i.id))}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </li>
          ))}
          {!list.length && <li className="py-6 text-center text-xs text-muted-foreground">{emptyText}</li>}
        </ul>
        <footer className="mt-2 space-y-1 border-t border-border pt-2 text-xs">
          <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><b className="tabular-nums text-foreground">{formatPrice(sub)}</b></div>
          <div className="flex justify-between text-muted-foreground"><span>Shipping</span><b className="tabular-nums text-foreground">{ship === 0 ? (sub ? "Free" : "—") : formatPrice(ship)}</b></div>
          <div className="flex justify-between text-sm font-bold text-foreground"><span>Total</span><b key={sub + ship} className="tabular-nums">{formatPrice(sub + ship)}</b></div>
          <button
            type="button"
            disabled={!list.length}
            onClick={onCheckout}
            className="mt-1 flex h-11 w-full items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {checkoutLabel}
          </button>
        </footer>
      </div>
    );
  }
);
CartSummaryCard.displayName = "CartSummaryCard";

export { CartSummaryCard };
