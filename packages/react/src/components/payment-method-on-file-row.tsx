"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PaymentMethodOnFileRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  method?: string;
  note?: string;
  onFile?: boolean;
}

/** Payment method on file row: the card note held for the visit and whether one is on file. No amounts are shown. */
export const PaymentMethodOnFileRow = React.forwardRef<HTMLDivElement, PaymentMethodOnFileRowProps>(function PaymentMethodOnFileRow(
  { className, method = "Card ending 4821", note = "Held at the front desk for this visit", onFile = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{method}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", onFile ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{onFile ? "On file" : "Not on file"}</span>
    </div>
  );
});
