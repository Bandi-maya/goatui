"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SmokeAndHazeApprovalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  effect?: string;
  note?: string;
  state?: "pending" | "approved" | "declined";
}

/** Smoke and haze approval row: an effect requested for the shoot and whether the studio has approved it. */
export const SmokeAndHazeApprovalRow = React.forwardRef<HTMLDivElement, SmokeAndHazeApprovalRowProps>(function SmokeAndHazeApprovalRow(
  { className, effect = "Haze machine for the backlit scene", note = "Alarm cover arranged by the studio manager", state = "pending", ...props }, ref
) {
  const labels = { pending: "Pending", approved: "Approved", declined: "Declined" } as const;
  const tone = { pending: "border-warning/40 bg-warning/10 text-warning", approved: "border-success/40 bg-success/10 text-success", declined: "border-destructive/40 bg-destructive/10 text-destructive" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{effect}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
