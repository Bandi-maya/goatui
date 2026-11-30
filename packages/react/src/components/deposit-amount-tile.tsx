"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DepositAmountTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  amount?: number;
  months?: number;
  dueDate?: string;
  refundNote?: string;
}

/** Deposit amount tile: security deposit with month multiple, due date and refund terms. */
export const DepositAmountTile = React.forwardRef<HTMLDivElement, DepositAmountTileProps>(function DepositAmountTile(
  { className, amount = 190000, months = 5, dueDate = "Due on signing, Fri 19 Dec", refundNote = "Refundable within 30 days of handover, less damages", ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Security deposit</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{amount.toLocaleString("en-IN")} <span className="rounded-md bg-muted px-1.5 py-0.5 align-middle text-[10px] font-medium text-muted-foreground">{months} months rent</span></p>
      <p className="mt-1.5 break-words text-xs font-medium text-warning">{dueDate}</p>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">{refundNote}</p>
    </div>
  );
});
