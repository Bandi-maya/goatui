"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BookingSummaryLine {
  id: string;
  label: string;
  detail?: string;
  amount?: string;
}

export interface BookingSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onConfirm"> {
  title?: string;
  /** Trip headline, e.g. "BLR → GOI · 12-14 Dec". */
  tripLine?: string;
  lines?: BookingSummaryLine[];
  total?: string;
  taxesNote?: string;
  onConfirm?: () => void;
  confirmLabel?: string;
}

/** Travel booking summary: trip headline, price lines and a confirm action. */
export const BookingSummaryCard = React.forwardRef<HTMLDivElement, BookingSummaryCardProps>(function BookingSummaryCard(
  { className, title = "Booking summary", tripLine, lines = [], total, taxesNote, onConfirm, confirmLabel = "Confirm booking", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {tripLine && <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{tripLine}</p>}
      <dl className="mt-3 space-y-2 text-sm">
        {lines.map((l) => (
          <div key={l.id} className="flex items-baseline justify-between gap-4">
            <dt className="min-w-0">
              <span className="block truncate text-foreground">{l.label}</span>
              {l.detail && <span className="text-xs tabular-nums text-muted-foreground">{l.detail}</span>}
            </dt>
            {l.amount && <dd className="shrink-0 font-medium tabular-nums text-foreground">{l.amount}</dd>}
          </div>
        ))}
      </dl>
      {total && (
        <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
          <span className="text-sm font-semibold text-foreground">Total</span>
          <span className="text-lg font-bold tabular-nums text-foreground">{total}</span>
        </div>
      )}
      {taxesNote && <p className="mt-1 text-xs text-muted-foreground">{taxesNote}</p>}
      {onConfirm && (
        <button type="button" onClick={onConfirm} className={cn("mt-4 min-h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          {confirmLabel}
        </button>
      )}
    </div>
  );
});
