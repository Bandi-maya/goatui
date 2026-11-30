"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ReferralTransferStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  destination?: string;
  note?: string;
  state?: "none" | "requested" | "accepted";
}

/** Referral transfer status row: the referral hospital and whether a transfer is not needed, requested or accepted. */
export const ReferralTransferStatusRow = React.forwardRef<HTMLDivElement, ReferralTransferStatusRowProps>(function ReferralTransferStatusRow(
  { className, destination = "City Referral Hospital", note = "Call placed by the duty vet at 9:40 PM", state = "requested", ...props }, ref
) {
  const labels = { none: "Not needed", requested: "Requested", accepted: "Accepted" } as const;
  const tone = { none: "border-border bg-muted text-muted-foreground", requested: "border-warning/40 bg-warning/10 text-warning", accepted: "border-success/40 bg-success/10 text-success" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{destination}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
