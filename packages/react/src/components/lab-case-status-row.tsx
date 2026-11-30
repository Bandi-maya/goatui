"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LabCaseStatus = "impressed" | "in-fabrication" | "ready-to-seat";

export interface LabCaseStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  work?: string;
  tooth?: number;
  lab?: string;
  sentDate?: string;
  dueDate?: string;
  status?: LabCaseStatus;
}

const STATUS_META: Record<LabCaseStatus, { label: string; tone: string }> = {
  impressed: { label: "Impressions sent", tone: "bg-muted text-muted-foreground" },
  "in-fabrication": { label: "In fabrication", tone: "bg-warning/10 text-warning" },
  "ready-to-seat": { label: "Ready to seat", tone: "bg-success/10 text-success" },
};

/** Lab case status row: crown or bridge work at the dental lab. */
export const LabCaseStatusRow = React.forwardRef<HTMLDivElement, LabCaseStatusRowProps>(function LabCaseStatusRow(
  {
    className,
    work = "Zirconia crown",
    tooth = 26,
    lab = "Precision Dental Lab",
    sentDate = "21 Nov",
    dueDate = "5 Dec",
    status = "in-fabrication",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {work} <span className="font-normal text-muted-foreground">· tooth {tooth}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">{lab} · sent {sentDate} · due {dueDate}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
    </div>
  );
});
