"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RegistrationRenewalRowProps extends React.HTMLAttributes<HTMLDivElement> {
  plate?: string;
  expiresOn?: string;
  daysLeft?: number;
  fee?: string;
  onRenew?: () => void;
}

/** Registration renewal row: plate, expiry countdown, fee and renew action. */
export const RegistrationRenewalRow = React.forwardRef<HTMLDivElement, RegistrationRenewalRowProps>(function RegistrationRenewalRow(
  { className, plate = "KA 05 MJ 4821", expiresOn = "Jan 31, 2027", daysLeft = 63, fee = "Rs 1,150", onRenew, ...props }, ref
) {
  const urgent = daysLeft <= 30;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-1 font-mono text-[11px] font-semibold tracking-wide text-foreground">{plate}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-xs text-muted-foreground">Registration expires {expiresOn} · {fee}</p>
        <p className={cn("text-xs font-medium tabular-nums", urgent ? "text-warning" : "text-muted-foreground")}>{daysLeft} days left</p>
      </div>
      {onRenew && (
        <button type="button" onClick={onRenew} className={cn("shrink-0 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          Renew
        </button>
      )}
    </div>
  );
});
