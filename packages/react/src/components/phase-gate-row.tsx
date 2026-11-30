"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon, XSmallIcon } from "../lib/select-shared";

export type PhaseGateStatus = "pending" | "approved" | "rejected";

export interface PhaseGateRowProps extends React.HTMLAttributes<HTMLDivElement> {
  gate?: string;
  phase?: string;
  approver?: string;
  date?: string;
  status?: PhaseGateStatus;
}

const STATUS: Record<PhaseGateStatus, { label: string; cls: string; icon: React.ReactNode }> = {
  pending: { label: "Pending", cls: "bg-muted text-muted-foreground", icon: <span className="size-1.5 rounded-full bg-current" /> },
  approved: { label: "Approved", cls: "bg-success/15 text-success", icon: <TickIcon size={9} /> },
  rejected: { label: "Rejected", cls: "bg-destructive/15 text-destructive", icon: <XSmallIcon size={9} /> },
};

/** Phase gate row: stage-gate approval with approver, date and status. */
export const PhaseGateRow = React.forwardRef<HTMLDivElement, PhaseGateRowProps>(function PhaseGateRow(
  { className, gate = "Gate 2: Build complete", phase = "Build", approver = "Steering committee", date = "Dec 12", status = "pending", ...props }, ref
) {
  const s = STATUS[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span aria-hidden="true" className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", s.cls)}>
        {s.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{gate}</p>
        <p className="break-words text-xs text-muted-foreground">{phase} phase · {approver} · {date}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", s.cls)}>{s.label}</span>
    </div>
  );
});
