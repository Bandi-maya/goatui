"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CheckoutExpressInvoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  guest?: string;
  total?: string;
  nights?: number;
  emailed?: boolean;
  onEmailedChange?: (emailed: boolean) => void;
}

/** Checkout express invoice row: a final invoice for a guest leaving without stopping at the desk, with an email toggle. */
export const CheckoutExpressInvoiceRow = React.forwardRef<HTMLDivElement, CheckoutExpressInvoiceRowProps>(function CheckoutExpressInvoiceRow(
  { className, guest = "Meera Rao, Room 512", total = "$684.50", nights = 3, emailed = false, onEmailedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(emailed);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{guest}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{nights} {nights === 1 ? "night" : "nights"} · {total}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onEmailedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Invoice emailed" : "Email invoice"}</button>
    </div>
  );
});
