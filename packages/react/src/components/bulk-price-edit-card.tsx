"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PricedListing {
  id: string;
  name: string;
  price: number;
}

export interface BulkPriceEditCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  listings?: PricedListing[];
  currency?: string;
  onApply?: (changes: { id: string; price: number }[]) => void;
}

const DEFAULT_LISTINGS: PricedListing[] = [
  { id: "bp-1", name: "Indigo cushion cover 40cm", price: 999 },
  { id: "bp-2", name: "Mustard cushion cover 40cm", price: 899 },
  { id: "bp-3", name: "Rose cushion cover 45cm", price: 1249 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const BulkPriceEditCard = React.forwardRef<HTMLDivElement, BulkPriceEditCardProps>(
  (
    { className, listings = DEFAULT_LISTINGS, currency = "Rs ", onApply, ...props },
    ref
  ) => {
    const [pct, setPct] = React.useState(10);
    const [applied, setApplied] = React.useState(false);
    const change = (p: number) => Math.round((p * pct) / 100);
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
        <h3 className="font-serif text-lg text-foreground">Bulk price edit</h3>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease percentage"
            onClick={() => setPct(Math.max(-50, pct - 5))}
            className="h-7 w-7 rounded-md border border-border text-sm text-foreground transition-colors hover:bg-muted"
          >
            -
          </button>
          <span className="min-w-16 text-center font-serif text-lg tabular-nums text-foreground">
            {pct > 0 ? `+${pct}` : pct}%
          </span>
          <button
            type="button"
            aria-label="Increase percentage"
            onClick={() => setPct(Math.min(50, pct + 5))}
            className="h-7 w-7 rounded-md border border-border text-sm text-foreground transition-colors hover:bg-muted"
          >
            +
          </button>
          <span className="text-[11px] text-muted-foreground">on {listings.length} listings</span>
        </div>
        <ul className="mt-2 divide-y divide-dashed divide-border">
          {listings.map((l) => (
            <li key={l.id} className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
              <span className="min-w-0 truncate text-muted-foreground">{l.name}</span>
              <span className="shrink-0 tabular-nums">
                <span className="text-muted-foreground line-through">{format(l.price, currency)}</span>{" "}
                <span className="font-medium text-foreground">{format(l.price + change(l.price), currency)}</span>
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={applied || pct === 0}
          onClick={() => {
            setApplied(true);
            onApply?.(listings.map((l) => ({ id: l.id, price: l.price + change(l.price) })));
          }}
          className="mt-2 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {applied ? "Prices updated" : "Apply to all"}
        </button>
      </div>
    );
  }
);
BulkPriceEditCard.displayName = "BulkPriceEditCard";

export { BulkPriceEditCard };
