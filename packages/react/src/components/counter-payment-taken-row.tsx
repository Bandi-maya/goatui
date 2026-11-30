"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CounterPaymentTakenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  note?: string;
  method?: string;
  taken?: boolean;
}

/** Counter payment taken row: the payment note at the counter and whether it is taken. */
export const CounterPaymentTakenRow = React.forwardRef<HTMLDivElement, CounterPaymentTakenRowProps>(function CounterPaymentTakenRow(
  { className, note = "Payment at the counter", method = "Card or cash accepted", taken = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{note}</p>
        <p className="break-words text-xs text-muted-foreground">{method}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", taken ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{taken ? "Taken" : "Due"}</span>
    </div>
  );
});
