"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PriceHistoryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  product?: string;
  currency?: string;
  prices?: number[];
  days?: number;
  currentPrice?: number;
}

const DEFAULT_PRICES = [1899, 1899, 1749, 1799, 1699, 1599, 1649, 1599, 1499, 1399, 1399, 1399];

function verdict(current: number, low: number, high: number) {
  if (current <= low) return "Lowest price this month - a good time to buy.";
  if (current >= high) return "At the monthly high - worth waiting for a drop.";
  return "Between the monthly low and high.";
}

const PriceHistoryCard = React.forwardRef<HTMLDivElement, PriceHistoryCardProps>(
  (
    {
      className,
      product = "Canvas tote - olive",
      currency = "Rs ",
      prices = DEFAULT_PRICES,
      days = 30,
      currentPrice = 1399,
      ...props
    },
    ref
  ) => {
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    const range = Math.max(1, high - low);
    const w = 100;
    const h = 32;
    const points = prices
      .map((p, i) => `${(i / (prices.length - 1)) * w},${h - ((p - low) / range) * (h - 4) - 2}`)
      .join(" ");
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
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg text-foreground">{product}</h3>
            <p className="text-[11px] text-muted-foreground">{days}-day price history</p>
          </div>
          <span className="shrink-0 text-right">
            <span className="block font-serif text-lg tabular-nums text-foreground">
              {currency}
              {currentPrice.toLocaleString("en-IN")}
            </span>
            <span className="block text-[10px] tabular-nums text-muted-foreground">
              low {currency}
              {low.toLocaleString("en-IN")} · high {currency}
              {high.toLocaleString("en-IN")}
            </span>
          </span>
        </div>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="mt-3 h-10 w-full"
          role="img"
          aria-label={`Price history for ${product}: low ${currency}${low}, high ${currency}${high}`}
        >
          <polyline points={points} fill="none" strokeWidth="1.5" className="stroke-primary" />
        </svg>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          {verdict(currentPrice, low, high)}
        </p>
      </div>
    );
  }
);
PriceHistoryCard.displayName = "PriceHistoryCard";

export { PriceHistoryCard };
