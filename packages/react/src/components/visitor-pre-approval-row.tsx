"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface VisitorPreApprovalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  visitor?: string;
  visit?: string;
  approved?: boolean;
  onApprovedChange?: (approved: boolean) => void;
}

/** Visitor pre-approval row: an expected visitor with date, and an approved toggle for the front desk. */
export const VisitorPreApprovalRow = React.forwardRef<HTMLDivElement, VisitorPreApprovalRowProps>(function VisitorPreApprovalRow(
  { className, visitor = "Rohit Sharma, plumber", visit = "Sun 30 Nov, 11 AM to 1 PM", approved = false, onApprovedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(approved);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{visitor}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{visit}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onApprovedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-primary bg-primary/10 text-primary", FOCUS_RING)}>{on ? "Approved" : "Approve"}</button>
    </div>
  );
});
