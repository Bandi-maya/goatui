"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type ReceiptLineKind = "charge" | "discount" | "total";

export interface TripReceiptLineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label?: string;
  amount?: number;
  kind?: ReceiptLineKind;
  currency?: string;
}

/** Trip receipt line row: one line on a receipt, a charge, a discount or the total. */
export const TripReceiptLineRow = React.forwardRef<HTMLDivElement, TripReceiptLineRowProps>(function TripReceiptLineRow(
  { className, label = "Distance 7.2 km", amount = 11.4, kind = "charge", currency = "$", ...props }, ref
) {
  const text = `${kind === "discount" ? "-" : ""}${currency}${Math.abs(amount).toFixed(2)}`;
  return (
    <div ref={ref} className={cn("flex w-full items-baseline justify-between gap-3 py-1.5", kind === "total" ? "border-t border-border pt-2.5" : "", className)} {...props}>
      <p className={cn("min-w-0 break-words text-sm", kind === "total" ? "font-semibold text-foreground" : "text-muted-foreground")}>{label}</p>
      <p className={cn("shrink-0 tabular-nums", kind === "total" ? "text-base font-bold text-foreground" : kind === "discount" ? "text-sm font-medium text-success" : "text-sm text-foreground")}>{text}</p>
    </div>
  );
});
