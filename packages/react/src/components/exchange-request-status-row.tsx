"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ExchangeRequestStatusRowProps extends Base {
  item: string;
  status: "requested" | "approved" | "shipped" | "completed" | "declined";
}

/** Exchange request status row. Says Requested, Approved, Replacement shipped, Completed or Declined. */
export const ExchangeRequestStatusRow = React.forwardRef<HTMLDivElement, ExchangeRequestStatusRowProps>(({ item, status, className, label, ...props }, ref) => {
  const text = { requested: "Requested", approved: "Approved", shipped: "Replacement shipped", completed: "Completed", declined: "Declined" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 text-xs text-muted-foreground">Exchange request</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "completed" || status === "approved" ? "bg-success/15" : status === "declined" ? "bg-destructive/15" : status === "shipped" ? "bg-primary/10" : "bg-warning/20")}>{text[status]}</span>
    </div>
  );
});
ExchangeRequestStatusRow.displayName = "ExchangeRequestStatusRow";
