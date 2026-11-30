"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CardExpiryNoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAction"> {
  brand?: string;
  last4?: string;
  expiryLabel?: string;
  daysLeft?: number;
  onAction?: () => void;
  onDismiss?: () => void;
}

const CardExpiryNotice = React.forwardRef<HTMLDivElement, CardExpiryNoticeProps>(
  (
    {
      className,
      brand = "Visa",
      last4 = "4242",
      expiryLabel = "expires 12/26",
      daysLeft = 31,
      onAction,
      onDismiss,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = React.useState(false);
    if (dismissed) return null;
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "w-full max-w-full rounded-md border border-warning/50 bg-warning/5 p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-foreground">
              {brand} ····{last4} {expiryLabel}
            </span>
            <span className="block text-xs text-muted-foreground">
              The card on your subscription expires in{" "}
              <span className="font-medium tabular-nums text-foreground">{daysLeft} days</span>. Update it to avoid
              an interruption.
            </span>
          </span>
          <button
            type="button"
            onClick={onAction}
            className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Update card
          </button>
          <button
            type="button"
            aria-label="Dismiss card expiry notice"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="shrink-0 rounded-md px-1.5 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-muted"
          >
            Later
          </button>
        </div>
      </div>
    );
  }
);
CardExpiryNotice.displayName = "CardExpiryNotice";

export { CardExpiryNotice };
