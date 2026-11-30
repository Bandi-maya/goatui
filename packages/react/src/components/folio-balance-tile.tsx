"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FolioBalanceTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  charges?: number;
  payments?: number;
  currency?: string;
}

/** Folio balance tile: room charges, payments so far and the balance still due on the guest folio. */
export const FolioBalanceTile = React.forwardRef<HTMLDivElement, FolioBalanceTileProps>(function FolioBalanceTile(
  { className, charges = 684.5, payments = 200, currency = "$", ...props }, ref
) {
  const due = Math.round((charges - payments) * 100) / 100;
  const money = (n: number) => `${currency}${Math.abs(n).toFixed(2)}`;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">{due < 0 ? "Credit on folio" : due === 0 ? "Folio settled" : "Balance due"}</p>
      <p className={cn("mt-1 text-2xl font-bold tabular-nums", due > 0 ? "text-foreground" : "text-success")}>{money(due)}</p>
      <dl className="mt-2 space-y-0.5 text-xs">
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Charges</dt><dd className="m-0 tabular-nums text-foreground">{money(charges)}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Payments</dt><dd className="m-0 tabular-nums text-foreground">{money(payments)}</dd></div>
      </dl>
    </div>
  );
});
