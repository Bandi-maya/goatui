"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TicketOrderLine {
  id: string;
  label: string;
  /** Preformatted, e.g. "2 x ₹1,499". */
  detail?: string;
  /** Preformatted, e.g. "₹2,998". */
  amount: string;
}

export interface TicketOrderSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onCheckout"> {
  title?: string;
  lines?: TicketOrderLine[];
  /** Preformatted grand total. */
  total?: string;
  feesNote?: string;
  onCheckout?: () => void;
  checkoutLabel?: string;
}

/** Ticket order summary: line items with fees and a checkout action. */
export const TicketOrderSummary = React.forwardRef<HTMLDivElement, TicketOrderSummaryProps>(function TicketOrderSummary(
  { className, title = "Order summary", lines = [], total, feesNote, onCheckout, checkoutLabel = "Checkout", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <dl className="mt-3 space-y-2 text-sm">
        {lines.map((l) => (
          <div key={l.id} className="flex items-baseline justify-between gap-4">
            <dt className="min-w-0 text-muted-foreground">
              <span className="block truncate text-foreground">{l.label}</span>
              {l.detail && <span className="text-xs tabular-nums">{l.detail}</span>}
            </dt>
            <dd className="shrink-0 font-medium tabular-nums text-foreground">{l.amount}</dd>
          </div>
        ))}
      </dl>
      {total && (
        <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-border pt-3">
          <span className="text-sm font-semibold text-foreground">Total</span>
          <span className="text-lg font-bold tabular-nums text-foreground">{total}</span>
        </div>
      )}
      {feesNote && <p className="mt-1 text-xs text-muted-foreground">{feesNote}</p>}
      {onCheckout && (
        <button type="button" onClick={onCheckout} className={cn("mt-4 min-h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          {checkoutLabel}{total && ` · ${total}`}
        </button>
      )}
    </div>
  );
});
