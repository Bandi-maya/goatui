"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What-if: add a fixed extra amount to every EMI and see what it saves. */
export interface ExtraPaymentWhatIfRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  emiLabel?: string;
  defaultExtra?: number;
  interestSavedLabel?: string;
  timeSavedLabel?: string;
  onChange?: (extra: number) => void;
}

export const ExtraPaymentWhatIfRow = React.forwardRef<HTMLDivElement, ExtraPaymentWhatIfRowProps>(
  function ExtraPaymentWhatIfRow(
    {
      className,
      emiLabel = "Rs 24,300",
      defaultExtra = 5000,
      interestSavedLabel = "Rs 3.1 lakh",
      timeSavedLabel = "2 years 4 months",
      onChange,
      ...props
    },
    ref
  ) {
    const [extra, setExtra] = React.useState(defaultExtra);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">What if you paid a little extra?</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Rs</span>
          <input
            type="number"
            min={0}
            step={500}
            value={extra}
            onChange={(e) => {
              const v = Math.max(0, Number(e.target.value) || 0);
              setExtra(v);
              onChange?.(v);
            }}
            aria-label="Extra amount per month"
            className="w-28 rounded-md border border-border bg-transparent px-2 py-1.5 text-sm text-foreground tabular-nums"
          />
          <span className="text-xs text-muted-foreground">extra every month, on top of {emiLabel}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-dashed border-border pt-2">
          <div>
            <p className="text-xs text-muted-foreground">Interest saved</p>
            <p className="text-sm font-medium text-success tabular-nums">{extra > 0 ? interestSavedLabel : "Rs 0"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Loan ends earlier by</p>
            <p className="text-sm font-medium text-foreground tabular-nums">{extra > 0 ? timeSavedLabel : "-"}</p>
          </div>
        </div>
      </div>
    );
  }
);

export default ExtraPaymentWhatIfRow;
