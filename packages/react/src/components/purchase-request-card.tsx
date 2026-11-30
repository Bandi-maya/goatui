"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export type RequestStatus = "pending" | "approved" | "rejected";
export interface PurchaseRequestCardProps {
  title: string;
  requester: string;
  amount: number;
  currency?: string;
  locale?: string;
  vendor?: string;
  reason?: string;
  status?: RequestStatus;
  onApprove?: () => void;
  onReject?: (reason: string) => void;
  className?: string;
}

const words: Record<RequestStatus, string> = { pending: "Waiting for approval", approved: "Approved", rejected: "Rejected" };

/** A request awaiting a decision. Reject needs a reason, so the requester always hears why. */
function PurchaseRequestCard({ title, requester, amount, currency = "USD", locale = "en-US", vendor, reason, status = "pending", onApprove, onReject, className }: PurchaseRequestCardProps) {
  const [st, setSt] = React.useState(status);
  const [asking, setAsking] = React.useState(false);
  const [why, setWhy] = React.useState("");
  const id = React.useId();
  React.useEffect(() => setSt(status), [status]);
  return (
    <section aria-label={`Purchase request: ${title}`} className={cn(card, "w-full max-w-md space-y-2", className)}>
      <header className="flex items-start justify-between gap-3"><div><h3 className="text-sm font-semibold text-foreground">{title}</h3><p className="text-xs text-muted-foreground">{requester}{vendor ? `, ${vendor}` : ""}</p></div>
        <p className="text-lg font-semibold tabular-nums text-foreground">{new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount)}</p></header>
      {reason && <p className="text-sm text-muted-foreground">{reason}</p>}
      <p role="status" className={cn("text-sm font-medium", st === "approved" ? "text-success" : st === "rejected" ? "text-destructive" : "text-warning")}>{words[st]}</p>
      {st === "pending" && !asking && (
        <div className="flex gap-2"><button type="button" className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setSt("approved"); onApprove?.(); }}>Approve</button><button type="button" className={cn(smallBtn, "border border-border")} onClick={() => setAsking(true)}>Reject</button></div>
      )}
      {st === "pending" && asking && (
        <div className="space-y-2"><label htmlFor={id} className="text-sm text-foreground">Reason for rejecting</label>
          <input id={id} value={why} onChange={(e) => setWhy(e.target.value)} className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <div className="flex gap-2"><button type="button" disabled={!why.trim()} className={cn(smallBtn, "bg-destructive text-destructive-foreground hover:bg-destructive")} onClick={() => { setSt("rejected"); onReject?.(why.trim()); }}>Confirm reject</button><button type="button" className={cn(smallBtn, "border border-border")} onClick={() => setAsking(false)}>Back</button></div></div>
      )}
    </section>
  );
}

export { PurchaseRequestCard };
