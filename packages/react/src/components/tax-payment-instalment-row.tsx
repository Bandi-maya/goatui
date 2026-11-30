"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TaxPaymentInstalmentRowProps extends Base {
  /** Instalment number, starting at 1. */
  number: number;
  /** Total instalments. */
  total: number;
  /** Amount text. */
  amount: string;
  /** Due date text. */
  dueOn: string;
  status: "paid" | "due" | "overdue";
}

/** Tax payment instalment row. Says Paid, Due or Overdue. */
export const TaxPaymentInstalmentRow = React.forwardRef<HTMLDivElement, TaxPaymentInstalmentRowProps>(({ number, total, amount, dueOn, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? `Instalment ${number} of ${total}`}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{amount} · {dueOn}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "paid" ? "bg-success/15" : status === "due" ? "bg-warning/20" : "bg-destructive/15")}>{status === "paid" ? "Paid" : status === "due" ? "Due" : "Overdue"}</span>
    </div>
  );
});
TaxPaymentInstalmentRow.displayName = "TaxPaymentInstalmentRow";
