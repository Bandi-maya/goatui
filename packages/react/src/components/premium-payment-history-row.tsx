"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PremiumPaymentHistoryRowProps extends Base {
  /** Payment date text, for example "Feb 1". */
  date: string;
  /** Amount text, for example "$112.40". */
  amount: string;
  status: "paid" | "due" | "late";
}

/** Premium payment history row. Says Paid, Due or Late. */
export const PremiumPaymentHistoryRow = React.forwardRef<HTMLDivElement, PremiumPaymentHistoryRowProps>(({ date, amount, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? date}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{amount}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "paid" ? "bg-success/15" : status === "due" ? "bg-warning/20" : "bg-destructive/15")}>{status === "paid" ? "Paid" : status === "due" ? "Due" : "Late"}</span>
    </div>
  );
});
PremiumPaymentHistoryRow.displayName = "PremiumPaymentHistoryRow";
