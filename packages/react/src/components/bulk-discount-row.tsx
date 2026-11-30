"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BulkTier {
  /** Smallest quantity for this tier. */
  min: number;
  /** Percent off. */
  percent: number;
}

export interface BulkDiscountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item: string;
  unitPrice: number;
  /** Quantity in the basket. */
  quantity: number;
  tiers: readonly BulkTier[];
  currency?: string;
}

/** A bulk discount row. A ladder of quantity tiers where reached ones carry a tick, the current price per unit, and a line in words on how many more reach the next tier. */
const BulkDiscountRow = React.forwardRef<HTMLDivElement, BulkDiscountRowProps>(({ item, unitPrice, quantity, tiers, currency = "$", className, ...props }, ref) => {
  const sorted = [...tiers].sort((a, b) => a.min - b.min);
  const reached = sorted.filter((t) => quantity >= t.min);
  const cur = reached[reached.length - 1];
  const next = sorted.find((t) => quantity < t.min);
  const price = unitPrice * (1 - (cur?.percent ?? 0) / 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{item}</p>
        <p className="text-sm font-semibold tabular-nums text-foreground">{currency}{price.toFixed(2)} each</p>
      </div>
      <ol className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${sorted.length}, minmax(0, 1fr))` }}>
        {sorted.map((t) => {
          const on = quantity >= t.min;
          return (
            <li key={t.min} aria-label={`${t.min} or more, ${t.percent} percent off${on ? ", reached" : ""}`} className={cn("flex flex-col items-center rounded-md border-2 px-1 py-1.5 text-center", on ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-foreground")}>
              <span className="flex items-center gap-1 text-xs font-semibold tabular-nums">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{t.min}+</span>
              <span className="text-xs">{t.percent}% off</span>
            </li>
          );
        })}
      </ol>
      <p role="status" className="mt-2 text-xs text-muted-foreground">{next ? `Add ${next.min - quantity} more for ${next.percent}% off` : "Best price reached"}</p>
    </div>
  );
});
BulkDiscountRow.displayName = "BulkDiscountRow";

export { BulkDiscountRow };
