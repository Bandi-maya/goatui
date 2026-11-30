"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon, XIcon } from "../lib/icons";

export interface FailedPayment {
  amount: string;
  reason: string;
  retryDate: string;
  invoiceRef: string;
}

export interface FailedPaymentAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  payment?: FailedPayment;
  onRetry?: () => void;
  onUpdateCard?: () => void;
  onDismiss?: () => void;
}

const DEFAULT_PAYMENT: FailedPayment = {
  amount: "Rs 4,999",
  reason: "Your card was declined (insufficient funds).",
  retryDate: "30 Nov 2026",
  invoiceRef: "INV-2026-1184",
};

const FailedPaymentAlert = React.forwardRef<HTMLDivElement, FailedPaymentAlertProps>(
  ({ className, payment = DEFAULT_PAYMENT, onRetry, onUpdateCard, onDismiss, ...props }, ref) => {
    const [dismissed, setDismissed] = React.useState(false);
    if (dismissed) return null;
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "w-full max-w-full rounded-md border border-destructive/30 bg-destructive/5 p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M12 9v4m0 4h.01" />
              <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Payment failed - <span className="tabular-nums">{payment.amount}</span>
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {payment.reason} We will retry on{" "}
              <span className="font-medium text-foreground">{payment.retryDate}</span> for invoice{" "}
              <span className="font-mono">{payment.invoiceRef}</span>. Your account stays active until then.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onUpdateCard}
                className="rounded-md bg-destructive px-2.5 py-1 text-xs font-medium text-destructive-foreground transition-colors hover:bg-destructive/90"
              >
                Update payment method
              </button>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <RefreshIcon className="h-3 w-3" aria-hidden />
                Retry now
              </button>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss payment alert"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <XIcon className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    );
  }
);
FailedPaymentAlert.displayName = "FailedPaymentAlert";

export { FailedPaymentAlert };
