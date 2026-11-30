"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/icons";

export interface BundleItem {
  id: string;
  name: string;
  price: number;
}

export interface BundleSaveCardProps extends React.HTMLAttributes<HTMLDivElement> {
  bundleName?: string;
  items?: BundleItem[];
  bundlePrice?: number;
  currency?: string;
  onAddBundle?: () => void;
}

const DEFAULT_ITEMS: BundleItem[] = [
  { id: "b-1", name: "Linen shirt", price: 1899 },
  { id: "b-2", name: "Canvas tote", price: 1399 },
  { id: "b-3", name: "Deck shoes", price: 2499 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const BundleSaveCard = React.forwardRef<HTMLDivElement, BundleSaveCardProps>(
  (
    {
      className,
      bundleName = "Weekend set",
      items = DEFAULT_ITEMS,
      bundlePrice = 4999,
      currency = "Rs ",
      onAddBundle,
      ...props
    },
    ref
  ) => {
    const separate = items.reduce((s, i) => s + i.price, 0);
    const saving = Math.max(0, separate - bundlePrice);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">{bundleName}</h3>
        <ul className="mt-2 space-y-1">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-2 text-xs text-foreground">
              <PlusIcon className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{item.name}</span>
              <span className="shrink-0 tabular-nums text-muted-foreground">{format(item.price, currency)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 space-y-1 border-t border-dashed border-border pt-3 text-sm">
          <p className="flex justify-between text-muted-foreground">
            <span>Bought separately</span>
            <span className="tabular-nums line-through">{format(separate, currency)}</span>
          </p>
          <p className="flex justify-between font-medium text-foreground">
            <span>As a bundle</span>
            <span className="tabular-nums">{format(bundlePrice, currency)}</span>
          </p>
          <p className="flex justify-between text-xs text-success">
            <span>You save</span>
            <span className="tabular-nums">{format(saving, currency)}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onAddBundle}
          className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Add bundle to cart
        </button>
      </div>
    );
  }
);
BundleSaveCard.displayName = "BundleSaveCard";

export { BundleSaveCard };
