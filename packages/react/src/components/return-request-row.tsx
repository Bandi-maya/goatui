"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReturnRequest {
  id: string;
  orderLabel: string;
  buyer: string;
  reason: string;
  refundAmount: number;
}

export interface ReturnRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResolve"> {
  request?: ReturnRequest;
  currency?: string;
  windowLabel?: string;
  onResolve?: (id: ReturnRequest["id"], approved: boolean) => void;
}

const DEFAULT_REQUEST: ReturnRequest = {
  id: "rr-1",
  orderLabel: "Order #1043",
  buyer: "Sana K.",
  reason: "Colour looks different from the photos",
  refundAmount: 1249,
};

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const ReturnRequestRow = React.forwardRef<HTMLDivElement, ReturnRequestRowProps>(
  (
    {
      className,
      request = DEFAULT_REQUEST,
      currency = "Rs ",
      windowLabel = "Answer within 2 days or it auto-approves",
      onResolve,
      ...props
    },
    ref
  ) => {
    const [resolved, setResolved] = React.useState<boolean | null>(null);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground">
            Return requested - {request.orderLabel}
          </span>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {format(request.refundAmount, currency)}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {request.buyer}: "{request.reason}"
        </p>
        {resolved === null ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-3">
            <span className="min-w-0 flex-1 text-[11px] text-warning">{windowLabel}</span>
            <button
              type="button"
              onClick={() => {
                setResolved(true);
                onResolve?.(request.id, true);
              }}
              className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Approve return
            </button>
            <button
              type="button"
              onClick={() => {
                setResolved(false);
                onResolve?.(request.id, false);
              }}
              className="shrink-0 rounded-md border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              Decline
            </button>
          </div>
        ) : (
          <p role="status" className="mt-3 border-t border-dashed border-border pt-3 text-[11px] text-muted-foreground">
            {resolved
              ? "Return approved - the buyer gets a pickup slot and a prepaid label."
              : "Return declined - the buyer can open a dispute within 3 days."}
          </p>
        )}
      </div>
    );
  }
);
ReturnRequestRow.displayName = "ReturnRequestRow";

export { ReturnRequestRow };
