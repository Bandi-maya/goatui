"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FindingSeverity = "low" | "medium" | "high";
export type ResponseState = "open" | "in-progress" | "closed";

export interface AuditFindingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  finding?: string;
  severity?: FindingSeverity;
  response?: ResponseState;
}

const SEV: Record<FindingSeverity, { label: string; tone: string }> = {
  low: { label: "Low", tone: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", tone: "bg-warning/10 text-warning" },
  high: { label: "High", tone: "bg-destructive/10 text-destructive" },
};
const RESP: Record<ResponseState, string> = { open: "No response yet", "in-progress": "Response in progress", closed: "Closed" };

/** Audit finding row: a finding with severity and the state of management's response. */
export const AuditFindingRow = React.forwardRef<HTMLDivElement, AuditFindingRowProps>(function AuditFindingRow(
  { className, finding = "Two grant expenses lacked a second approver", severity = "medium", response = "in-progress", ...props }, ref
) {
  const s = SEV[severity];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", s.tone)}>{s.label}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{finding}</p>
        <p className={cn("break-words text-xs", response === "closed" ? "text-success" : "text-muted-foreground")}>{RESP[response]}</p>
      </div>
    </div>
  );
});
