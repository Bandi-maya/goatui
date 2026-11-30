"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export interface ContractRenewalRowProps {
  vendor: string;
  contract: string;
  /** Whole days until renewal; negative means already past. */
  daysLeft: number;
  value?: string;
  autoRenews?: boolean;
  onRenew?: () => void;
  onCancel?: () => void;
  className?: string;
}

/** Upcoming renewal. Urgency is written out (overdue, due soon, upcoming) and the notice about auto-renewal is explicit. */
function ContractRenewalRow({ vendor, contract, daysLeft, value, autoRenews, onRenew, onCancel, className }: ContractRenewalRowProps) {
  const [choice, setChoice] = React.useState<null | "renew" | "cancel">(null);
  const state = daysLeft < 0 ? { w: `Ended ${-daysLeft} days ago`, c: "text-destructive" } : daysLeft <= 30 ? { w: daysLeft === 0 ? "Renews today" : `Due in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`, c: "text-warning" } : { w: `In ${daysLeft} days`, c: "text-muted-foreground" };
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="min-w-40 flex-1"><p className="text-sm font-medium text-foreground">{vendor}</p><p className="text-xs text-muted-foreground">{contract}{value ? `, ${value}` : ""}{autoRenews ? ", renews automatically" : ""}</p></div>
      <p role="status" className={cn("text-sm font-medium", choice ? "text-foreground" : state.c)}>{choice === "renew" ? "Renewal started" : choice === "cancel" ? "Cancellation requested" : state.w}</p>
      {!choice && <div className="flex gap-1"><button type="button" aria-label={`Renew ${contract}`} className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setChoice("renew"); onRenew?.(); }}>Renew</button><button type="button" aria-label={`Cancel ${contract}`} className={cn(smallBtn, "border border-border")} onClick={() => { setChoice("cancel"); onCancel?.(); }}>Cancel</button></div>}
    </div>
  );
}

export { ContractRenewalRow };
