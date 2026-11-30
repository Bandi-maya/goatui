"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowRightIcon } from "../lib/icons";

export interface PriceDropAlertCardProps extends React.HTMLAttributes<HTMLDivElement> {
  product?: string;
  oldPrice?: number;
  newPrice?: number;
  currency?: string;
  onBuyNow?: () => void;
  onSnooze?: () => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const PriceDropAlertCard = React.forwardRef<HTMLDivElement, PriceDropAlertCardProps>(
  (
    {
      className,
      product = "Canvas tote - olive",
      oldPrice = 1899,
      newPrice = 1399,
      currency = "Rs ",
      onBuyNow,
      onSnooze,
      ...props
    },
    ref
  ) => {
    const drop = Math.max(0, Math.round(((oldPrice - newPrice) / Math.max(1, oldPrice)) * 100));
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
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Price drop on a saved item</p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-success">
            <ArrowDownIcon className="h-3 w-3" aria-hidden />
            {drop}%
          </span>
        </div>
        <h3 className="mt-1 font-serif text-lg text-foreground">{product}</h3>
        <p className="mt-1 text-sm">
          <span className="text-muted-foreground line-through tabular-nums">{format(oldPrice, currency)}</span>{" "}
          <span className="font-semibold tabular-nums text-foreground">{format(newPrice, currency)}</span>
        </p>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-3">
          <button
            type="button"
            onClick={onBuyNow}
            className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Buy at this price
            <ArrowRightIcon className="h-3 w-3" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onSnooze}
            className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Remind me later
          </button>
        </div>
      </div>
    );
  }
);
PriceDropAlertCard.displayName = "PriceDropAlertCard";

export { PriceDropAlertCard };
