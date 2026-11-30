"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface OrderIssueReportRowProps extends Base {
  /** What went wrong, for example "Item arrived damaged". */
  issue: string;
  status: "open" | "review" | "resolved";
  /** Report date text. */
  reportedOn?: string;
}

/** Order issue report row. Says Open, In review or Resolved. */
export const OrderIssueReportRow = React.forwardRef<HTMLDivElement, OrderIssueReportRowProps>(({ issue, status, reportedOn, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? issue}</p>
        {reportedOn && <p className="m-0 text-xs tabular-nums text-muted-foreground">Reported {reportedOn}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "resolved" ? "bg-success/15" : status === "review" ? "bg-primary/10" : "bg-warning/20")}>{status === "resolved" ? "Resolved" : status === "review" ? "In review" : "Open"}</span>
    </div>
  );
});
OrderIssueReportRow.displayName = "OrderIssueReportRow";
