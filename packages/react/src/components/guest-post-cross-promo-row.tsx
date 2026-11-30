"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** You feature their letter, they feature yours. */
export interface GuestPostCrossPromoRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  partnerLabel?: string;
  termsLabel?: string;
  onConfirm?: () => void;
}

export const GuestPostCrossPromoRow = React.forwardRef<HTMLDivElement, GuestPostCrossPromoRowProps>(
  function GuestPostCrossPromoRow(
    {
      className,
      partnerLabel = "Sample Letter",
      termsLabel = "they feature you Saturday, you feature them next week",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [confirmed, setConfirmed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Cross-promo, {partnerLabel}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              confirmed ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {confirmed ? "Confirmed" : "Proposed"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{termsLabel}.</p>
        {!confirmed && (
          <button
            type="button"
            onClick={() => {
              setConfirmed(true);
              onConfirm?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Confirm the swap
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {confirmed
            ? "Confirmed. Their blurb lands in your draft folder."
            : "Swaps with same-size lists grow both for free."}
        </p>
      </div>
    );
  }
);

export default GuestPostCrossPromoRow;
