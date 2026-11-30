"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Over 30 minutes late? The fare comes back to you. */
export interface DelayRepayClaimRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  delayLabel?: string;
  refundLabel?: string;
  onClaim?: () => void;
}

export const DelayRepayClaimRow = React.forwardRef<HTMLDivElement, DelayRepayClaimRowProps>(
  function DelayRepayClaimRow(
    {
      className,
      delayLabel = "38 minutes late, Sample Line",
      refundLabel = "half the fare back",
      onClaim,
      ...props
    },
    ref
  ) {
    const [claimed, setClaimed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Delay repay</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              claimed ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {claimed ? "Submitted" : "Eligible"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{delayLabel}: {refundLabel}.</p>
        {!claimed && (
          <button
            type="button"
            onClick={() => {
              setClaimed(true);
              onClaim?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Claim the refund
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {claimed
            ? "Claim submitted. It pays within 5 working days."
            : "One tap claims it. No forms, no photos."}
        </p>
      </div>
    );
  }
);

export default DelayRepayClaimRow;
