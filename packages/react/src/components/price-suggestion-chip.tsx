"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PriceSuggestionChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  suggested?: number;
  rangeLow?: number;
  rangeHigh?: number;
  basisLabel?: string;
  currency?: string;
  onApply?: (price: number) => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const PriceSuggestionChip = React.forwardRef<HTMLDivElement, PriceSuggestionChipProps>(
  (
    {
      className,
      suggested = 1249,
      rangeLow = 999,
      rangeHigh = 1499,
      basisLabel = "From 38 similar listings sold this month",
      currency = "Rs ",
      onApply,
      ...props
    },
    ref
  ) => {
    const [applied, setApplied] = React.useState(false);
    const span = Math.max(1, rangeHigh - rangeLow);
    const pct = Math.min(100, Math.max(0, Math.round(((suggested - rangeLow) / span) * 100)));
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-muted-foreground">Suggested price</span>
            <span className="font-serif text-xl tabular-nums text-foreground">{format(suggested, currency)}</span>
          </span>
          {applied ? (
            <span role="status" className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
              Applied
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                setApplied(true);
                onApply?.(suggested);
              }}
              className="shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Use this price
            </button>
          )}
        </div>
        <div className="mt-3">
          <div className="relative h-1.5 w-full rounded-full bg-muted">
            <span
              aria-hidden
              className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-card bg-primary shadow"
              style={{ left: `calc(${pct}% - 6px)` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
            <span>{format(rangeLow, currency)}</span>
            <span>{format(rangeHigh, currency)}</span>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">{basisLabel}</p>
      </div>
    );
  }
);
PriceSuggestionChip.displayName = "PriceSuggestionChip";

export { PriceSuggestionChip };
