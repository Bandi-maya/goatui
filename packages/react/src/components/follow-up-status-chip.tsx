"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FollowUpStatus = "to-send" | "sent" | "replied" | "no-reply" | "scheduled";

export interface FollowUpStatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: FollowUpStatus;
  /** Days since sent, for sent and no reply. */
  days?: number;
}

const W: Record<FollowUpStatus, string> = { "to-send": "To send", sent: "Sent", replied: "Replied", "no-reply": "No reply", scheduled: "Scheduled" };
const P: Record<FollowUpStatus, string> = { "to-send": "M4 4h12v9H8l-4 3z", sent: "M3 10l14-6-5 12-2-5z", replied: "M4 10.5l4 4 8-9", "no-reply": "M5 5l10 10M15 5L5 15", scheduled: "M10 3a7 7 0 100 14 7 7 0 000-14zM10 6v4l3 2" };

/** A follow up status chip. An icon and a word (To send, Sent, Replied, No reply, Scheduled) with days since for sent and no reply. Fill and border style differ per state so it reads without colour. */
const FollowUpStatusChip = React.forwardRef<HTMLSpanElement, FollowUpStatusChipProps>(({ status, days, className, ...props }, ref) => (
  <span ref={ref} role="status" className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", status === "replied" ? "border-foreground bg-foreground text-background" : status === "no-reply" ? "border-dashed border-foreground text-foreground" : status === "to-send" ? "border-foreground text-foreground" : "border-border bg-muted text-foreground", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={P[status]} /></svg>{W[status]}{days !== undefined && (status === "sent" || status === "no-reply") ? `, ${days} ${days === 1 ? "day" : "days"}` : ""}
  </span>
));
FollowUpStatusChip.displayName = "FollowUpStatusChip";

export { FollowUpStatusChip };
