"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface LeaveRequestCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  student: string;
  /** Date range text. */
  dates: string;
  days: number;
  reason: string;
  requestedBy: string;
  status: "pending" | "approved" | "declined";
  onApprove?: () => void;
  onDecline?: () => void;
}

const STATUS = { pending: "bg-warning/20 text-foreground", approved: "bg-success/15 text-success", declined: "bg-destructive/15 text-destructive" } as const;

/** Leave request with dates, reason and approve or decline buttons while pending. */
export const LeaveRequestCard = React.forwardRef<HTMLDivElement, LeaveRequestCardProps>(({ student, dates, days, reason, requestedBy, status, onApprove, onDecline, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? `Leave request, ${student}`} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-start justify-between gap-3"><div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">{student}</h3><p className="m-0 text-xs tabular-nums text-muted-foreground">{dates}, {days} {days === 1 ? "day" : "days"}</p></div><span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", STATUS[status])}>{status}</span></div>
    <p className="m-0 text-sm text-foreground">{reason}</p>
    <p className="m-0 text-[11px] text-muted-foreground">Requested by {requestedBy}</p>
    {status === "pending" && (onApprove || onDecline) && (
      <div className="flex gap-2 pt-1">
        {onApprove && <button type="button" onClick={onApprove} className="h-8 appearance-none rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Approve</button>}
        {onDecline && <button type="button" onClick={onDecline} className="h-8 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Decline</button>}
      </div>
    )}
  </article>
));
LeaveRequestCard.displayName = "LeaveRequestCard";
