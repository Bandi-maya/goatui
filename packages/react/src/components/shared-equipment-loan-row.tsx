"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SharedEquipmentLoanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  borrower?: string;
  due?: string;
  state?: "on-loan" | "returned" | "overdue";
}

/** Shared equipment loan row: a shared item lent to a housemate with the due back date and its state. */
export const SharedEquipmentLoanRow = React.forwardRef<HTMLDivElement, SharedEquipmentLoanRowProps>(function SharedEquipmentLoanRow(
  { className, item = "Cordless drill", borrower = "Borrowed by Nikhil", due = "Due back Fri 5 Dec", state = "on-loan", ...props }, ref
) {
  const labels = { "on-loan": "On loan", returned: "Returned", overdue: "Overdue" } as const;
  const tone = { "on-loan": "border-primary/40 bg-primary/10 text-primary", returned: "border-success/40 bg-success/10 text-success", overdue: "border-destructive/40 bg-destructive/10 text-destructive" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{borrower}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{due}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
