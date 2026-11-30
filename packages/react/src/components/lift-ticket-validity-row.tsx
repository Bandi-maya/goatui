"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LiftTicketValidityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ticket?: string;
  holder?: string;
  daysLeft?: number;
  validUntil?: string;
}

/** Lift ticket validity row: whose ticket, when it ends, and how many days remain. */
export const LiftTicketValidityRow = React.forwardRef<HTMLDivElement, LiftTicketValidityRowProps>(function LiftTicketValidityRow(
  { className, ticket = "3 day lift ticket", holder = "Meera Rao", daysLeft = 2, validUntil = "Valid until 3 Dec", ...props }, ref
) {
  const expired = daysLeft <= 0;
  const label = expired ? "Expired" : daysLeft === 1 ? "Last day" : `${daysLeft} days left`;
  const tone = expired ? "border-destructive/40 bg-destructive/10 text-destructive" : daysLeft === 1 ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <div ref={ref} className={cn("flex w-full items-start justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{ticket} · {holder}</p>
        <p className="break-words text-xs text-muted-foreground">{validUntil}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums", tone)}>{label}</span>
    </div>
  );
});
