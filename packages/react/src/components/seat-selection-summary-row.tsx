"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, fmtMoney, sumMoney } from "../lib/event-utils";

export interface SelectedSeat {
  label: string;
  price: number;
}

export interface SeatSelectionSummaryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  seats: readonly SelectedSeat[];
  currency?: string;
  onClear?: () => void;
}

/** Summary of chosen seats with a computed subtotal. Empty state is written. */
const SeatSelectionSummaryRow = React.forwardRef<HTMLDivElement, SeatSelectionSummaryRowProps>(({ seats, currency = "$", onClear, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <div className="min-w-0 flex-1 text-sm">
      {seats.length ? (
        <>
          <p className="font-semibold">{seats.length} {seats.length === 1 ? "seat" : "seats"} · {fmtMoney(sumMoney(seats.map((s) => s.price)), currency)}</p>
          <p className="truncate text-muted-foreground">{seats.map((s) => s.label).join(", ")}</p>
        </>
      ) : <p className="text-muted-foreground">No seats selected</p>}
    </div>
    {onClear && seats.length ? <button type="button" onClick={onClear} className={cn("min-h-11 rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing)}>Clear seats</button> : null}
  </div>
));
SeatSelectionSummaryRow.displayName = "SeatSelectionSummaryRow";

export { SeatSelectionSummaryRow };
