"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface DelegationValue { delegate: string; from: string; to: string; limit?: number }
export interface ApprovalDelegationCardProps {
  delegates: readonly string[];
  /** Called when the delegation is saved. */
  onSave?: (value: DelegationValue) => void;
  /** Called when an active delegation is ended. */
  onRevoke?: () => void;
  className?: string;
}

/** Hand approvals to someone while away. Needs a delegate and a valid date range; shows the active delegation and lets you end it. */
function ApprovalDelegationCard({ delegates, onSave, onRevoke, className }: ApprovalDelegationCardProps) {
  const uid = React.useId();
  const [delegate, setDelegate] = React.useState("");
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const [limit, setLimit] = React.useState("");
  const [active, setActive] = React.useState<DelegationValue | null>(null);
  const rangeBad = !!from && !!to && to < from;
  const ok = !!delegate && !!from && !!to && !rangeBad;
  const inp = "min-h-11 w-full rounded-lg border border-border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  if (active) return (
    <section aria-label="Approval delegation" className={cn(card, "w-full max-w-md space-y-2", className)}>
      <p role="status" className="text-sm text-foreground">Delegated to <b>{active.delegate}</b> from {active.from} to {active.to}{active.limit ? `, up to ${active.limit}` : ""}.</p>
      <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => { setActive(null); onRevoke?.(); }}>End delegation</button>
    </section>
  );
  return (
    <form aria-label="Approval delegation" className={cn(card, "w-full max-w-md space-y-3", className)} onSubmit={(e) => { e.preventDefault(); if (!ok) return; const v = { delegate, from, to, limit: limit ? Number(limit) : undefined }; setActive(v); onSave?.(v); }}>
      <div><label htmlFor={`${uid}d`} className="text-sm text-foreground">Delegate</label><select id={`${uid}d`} className={inp} value={delegate} onChange={(e) => setDelegate(e.target.value)}><option value="">Choose a person</option>{delegates.map((d) => <option key={d}>{d}</option>)}</select></div>
      <div className="grid grid-cols-2 gap-2"><div><label htmlFor={`${uid}f`} className="text-sm text-foreground">From</label><input id={`${uid}f`} type="date" className={inp} value={from} onChange={(e) => setFrom(e.target.value)} /></div><div><label htmlFor={`${uid}t`} className="text-sm text-foreground">To</label><input id={`${uid}t`} type="date" aria-invalid={rangeBad} className={inp} value={to} onChange={(e) => setTo(e.target.value)} /></div></div>
      {rangeBad && <p role="alert" className="text-xs text-destructive">The end date is before the start date.</p>}
      <div><label htmlFor={`${uid}l`} className="text-sm text-foreground">Amount limit (optional)</label><input id={`${uid}l`} type="number" min={0} className={inp} value={limit} onChange={(e) => setLimit(e.target.value)} /></div>
      <button type="submit" disabled={!ok} className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")}>Delegate approvals</button>
    </form>
  );
}

export { ApprovalDelegationCard };
