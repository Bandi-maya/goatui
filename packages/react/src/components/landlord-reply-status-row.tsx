"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type LandlordReply = "waiting" | "replied" | "declined";

export interface LandlordReplyStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  landlord?: string;
  listing?: string;
  status?: LandlordReply;
  sentAgo?: string;
  onNudge?: () => void;
}

const META: Record<LandlordReply, { label: string; tone: string }> = {
  waiting: { label: "Waiting", tone: "bg-warning/10 text-warning" },
  replied: { label: "Replied", tone: "bg-success/10 text-success" },
  declined: { label: "Declined", tone: "bg-destructive/10 text-destructive" },
};

/** Landlord reply status row: whether the landlord answered, with a nudge while waiting. */
export const LandlordReplyStatusRow = React.forwardRef<HTMLDivElement, LandlordReplyStatusRowProps>(function LandlordReplyStatusRow(
  { className, landlord = "Rajesh Iyer", listing = "14B, Lakeview Residency", status = "waiting", sentAgo = "sent 2 days ago", onNudge, ...props },
  ref
) {
  const m = META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{landlord} <span className="font-normal text-muted-foreground">· {listing}</span></p>
        <p className="break-words text-xs text-muted-foreground">{sentAgo}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
      {status === "waiting" && (
        <button type="button" onClick={onNudge} className={cn("shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          Nudge
        </button>
      )}
    </div>
  );
});
