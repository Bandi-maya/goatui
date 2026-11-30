"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CurrencyConverterCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  from: string;
  to: string;
  /** Units of `to` per 1 unit of `from`. */
  rate: number;
  defaultAmount?: number;
  /** e.g. "1 USD = 84.2 INR · Nov 29". */
  rateNote?: string;
  onAmountChange?: (amount: number) => void;
}

/** Currency converter mini card: amount in, converted total out. */
const CurrencyConverterCard = React.forwardRef<HTMLElement, CurrencyConverterCardProps>(
  ({ className, "aria-label": ariaLabel, from, to, rate, defaultAmount = 100, rateNote, onAmountChange, ...props }, ref) => {
    const [amount, setAmount] = React.useState(defaultAmount);
    const uid = React.useId();
    const converted = amount * rate;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xs px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4">
            <label htmlFor={uid} className="text-xs font-medium text-muted-foreground">
              Amount in {from}
            </label>
            <input
              id={uid}
              type="number"
              min={0}
              value={amount}
              onChange={(e) => {
                const v = Number(e.target.value);
                setAmount(v);
                onAmountChange?.(v);
              }}
              className="mt-1 min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p aria-live="polite" className="mt-3 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
              {converted.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              <span className="ml-1 text-sm font-normal text-muted-foreground">{to}</span>
            </p>
            {rateNote && <p className="mt-1 text-xs tabular-nums text-muted-foreground">{rateNote}</p>}
          </div>
        </div>
      </section>
    );
  }
);
CurrencyConverterCard.displayName = "CurrencyConverterCard";

export { CurrencyConverterCard };
