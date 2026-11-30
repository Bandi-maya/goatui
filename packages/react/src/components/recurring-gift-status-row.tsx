"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecurringGiftStatusRowProps extends Base {
  donor: string;
  /** Amount text, for example "$25.00". */
  amount: string;
  cadence: "monthly" | "yearly";
  status: "active" | "paused" | "failed";
}

/** Recurring gift status row. Says Active, Paused or Payment failed. */
export const RecurringGiftStatusRow = React.forwardRef<HTMLDivElement, RecurringGiftStatusRowProps>(({ donor, amount, cadence, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? donor}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{amount} {cadence === "monthly" ? "every month" : "every year"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "active" ? "bg-success/15" : status === "paused" ? "bg-muted" : "bg-destructive/15")}>{status === "active" ? "Active" : status === "paused" ? "Paused" : "Payment failed"}</span>
    </div>
  );
});
RecurringGiftStatusRow.displayName = "RecurringGiftStatusRow";
