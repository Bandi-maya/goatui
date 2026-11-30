"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface DepositDueCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPay"> {
  amount?: number;
  totalLabel?: string;
  holdLabel?: string;
  currency?: string;
  onPay?: () => void;
  onSkip?: () => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const DepositDueCard = React.forwardRef<HTMLDivElement, DepositDueCardProps>(
  (
    {
      className,
      amount = 300,
      totalLabel = "Deducted from the Rs 799 total on the day",
      holdLabel = "Holds your slot for the next 30 minutes",
      currency = "Rs ",
      onPay,
      onSkip,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">Deposit to book</h3>
        <span className="font-serif text-2xl tabular-nums text-foreground">{format(amount, currency)}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{totalLabel}</p>
      <p className="mt-1 flex items-center gap-1 text-[11px] text-warning">
        <ClockIcon className="h-3 w-3" aria-hidden />
        {holdLabel}
      </p>
      <div className="mt-3 flex flex-col gap-2 border-t border-dashed border-border pt-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onSkip}
          className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Book without deposit
        </button>
        <button
          type="button"
          onClick={onPay}
          className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Pay {format(amount, currency)}
        </button>
      </div>
    </div>
  )
);
DepositDueCard.displayName = "DepositDueCard";

export { DepositDueCard };
