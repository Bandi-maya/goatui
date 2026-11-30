"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type MinutesStatus = "draft" | "circulated" | "approved";

export interface MinutesApprovalStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  meeting?: string;
  status?: MinutesStatus;
  detail?: string;
  onApprove?: () => void;
}

const META: Record<MinutesStatus, { label: string; tone: string }> = {
  draft: { label: "Draft", tone: "bg-muted text-muted-foreground" },
  circulated: { label: "Circulated", tone: "bg-warning/10 text-warning" },
  approved: { label: "Approved", tone: "bg-success/10 text-success" },
};

/** Minutes approval status row: where one meeting's minutes are in review, with an approve action once circulated. */
export const MinutesApprovalStatusRow = React.forwardRef<HTMLDivElement, MinutesApprovalStatusRowProps>(function MinutesApprovalStatusRow(
  { className, meeting = "October regular meeting", status = "circulated", detail = "Sent to 9 directors on 4 Nov", onApprove, ...props }, ref
) {
  const m = META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{meeting}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
      {status === "circulated" && (
        <button type="button" onClick={onApprove} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>Approve</button>
      )}
    </div>
  );
});
