"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CreditApplyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  credit?: number;
  orderTotal?: number;
  currency?: string;
  applied?: boolean;
  onChange?: (applied: boolean) => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const CreditApplyRow = React.forwardRef<HTMLDivElement, CreditApplyRowProps>(
  (
    {
      className,
      credit = 640,
      orderTotal = 5499,
      currency = "Rs ",
      applied = false,
      onChange,
      ...props
    },
    ref
  ) => {
    const [on, setOn] = React.useState(applied);
    const usable = Math.min(credit, orderTotal);
    const remaining = orderTotal - (on ? usable : 0);
    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full max-w-full items-center gap-3 rounded-md border border-border bg-card p-3",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-foreground">
            Use <span className="font-semibold tabular-nums">{format(usable, currency)}</span> credit
          </span>
          <span className="block text-[11px] text-muted-foreground">
            {on ? (
              <>
                Remaining to pay{" "}
                <span className="font-medium tabular-nums text-foreground">{format(remaining, currency)}</span>
              </>
            ) : (
              <>Balance available: <span className="tabular-nums">{format(credit, currency)}</span></>
            )}
          </span>
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Apply credit to this order"
          onClick={() => {
            const next = !on;
            setOn(next);
            onChange?.(next);
          }}
          className={cn(
            "relative h-5 w-9 shrink-0 rounded-full transition-colors",
            on ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
              on ? "left-[1.125rem]" : "left-0.5"
            )}
          />
        </button>
      </div>
    );
  }
);
CreditApplyRow.displayName = "CreditApplyRow";

export { CreditApplyRow };
