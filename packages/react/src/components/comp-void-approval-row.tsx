"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CompVoidApprovalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  kind?: "comp" | "void";
  item?: string;
  table?: string;
  amount?: string;
  reason?: string;
  requestedBy?: string;
  onApprove?: () => void;
  onDeny?: () => void;
}

/** Comp or void approval row: manager decision on a comped or voided item. */
export const CompVoidApprovalRow = React.forwardRef<HTMLDivElement, CompVoidApprovalRowProps>(function CompVoidApprovalRow(
  {
    className,
    kind = "comp",
    item = "Burnt basque cheesecake",
    table = "T07",
    amount = "₹650",
    reason = "Arrived overbaked; guest declined a remake.",
    requestedBy = "Riya",
    onApprove,
    onDeny,
    ...props
  },
  ref
) {
  const comp = kind === "comp";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2">
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", comp ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive")}>
          {kind}
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{item} <span className="font-normal text-muted-foreground">· {table}</span></p>
          <p className="break-words text-xs text-muted-foreground">{amount} · requested by {requestedBy}</p>
        </div>
      </div>
      <p className="mt-1.5 break-words text-xs leading-relaxed text-muted-foreground">{reason}</p>
      <div className="mt-2 flex gap-1.5" role="group" aria-label={`${kind} approval`}>
        <button
          type="button"
          onClick={onApprove}
          className={cn("rounded-md bg-success/10 px-2.5 py-1 text-xs font-medium text-success hover:bg-success/15", FOCUS_RING)}
        >
          Approve
        </button>
        <button
          type="button"
          onClick={onDeny}
          className={cn("rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground", FOCUS_RING)}
        >
          Deny
        </button>
      </div>
    </div>
  );
});
