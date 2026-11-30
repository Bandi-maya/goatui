"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CustomsDutyDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  description?: string;
  amount?: number;
  paid?: boolean;
  onPay?: () => void;
}

/** Customs duty due row: the duty and tax owed on an import, with a pay action until paid. */
export const CustomsDutyDueRow = React.forwardRef<HTMLDivElement, CustomsDutyDueRowProps>(function CustomsDutyDueRow(
  { className, description = "Import duty and GST, electronics", amount = 2840, paid = false, onPay, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{description}</p>
        <p className={cn("text-sm font-semibold tabular-nums", paid ? "text-success" : "text-foreground")}>{amount.toLocaleString("en-IN")}</p>
      </div>
      {paid ? (
        <span className="shrink-0 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Paid</span>
      ) : (
        <button type="button" onClick={onPay} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-primary bg-primary/10 text-primary", FOCUS_RING)}>Pay duty</button>
      )}
    </div>
  );
});
