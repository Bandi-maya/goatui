"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Small business rate relief: do you qualify and what is it worth. */
export interface BusinessRateReliefRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  business?: string;
  rateableValue?: number;
  reliefPercent?: number;
  yearlySaving?: number;
  onApply?: () => void;
}

export const BusinessRateReliefRow = React.forwardRef<HTMLDivElement, BusinessRateReliefRowProps>(
  function BusinessRateReliefRow(
    {
      className,
      business = "Orchard Lane Bakery Ltd",
      rateableValue = 11400,
      reliefPercent = 100,
      yearlySaving = 5686,
      onApply,
      ...props
    },
    ref
  ) {
    const [applied, setApplied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Small business rate relief</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              applied ? "bg-success/10 text-success" : "bg-success/10 text-success"
            )}
          >
            {applied ? "Applied" : "Likely eligible"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{business}</p>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Rateable value</dt>
            <dd className="tabular-nums text-foreground">£{rateableValue.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Relief</dt>
            <dd className="tabular-nums text-success">{reliefPercent}%</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Worth about</dt>
            <dd className="font-semibold tabular-nums text-foreground">£{yearlySaving.toLocaleString()} a year</dd>
          </div>
        </dl>
        {!applied && (
          <button
            type="button"
            onClick={() => {
              setApplied(true);
              onApply?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Apply for the relief
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {applied
            ? "Application sent. The relief shows on your next rates bill."
            : "Under £12,000 rateable value usually means no business rates at all."}
        </p>
      </div>
    );
  }
);

export default BusinessRateReliefRow;
