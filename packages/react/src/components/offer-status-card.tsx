"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export type OfferState = "draft" | "sent" | "accepted" | "declined" | "expired";
export interface OfferStatusCardProps {
  candidate: string;
  role: string;
  salary?: string;
  state?: OfferState;
  /** For example "Fri 12 Dec". Shown while sent. */
  expires?: string;
  onSend?: () => void;
  onWithdraw?: () => void;
  className?: string;
}

const words: Record<OfferState, string> = { draft: "Draft, not sent", sent: "Sent, waiting for reply", accepted: "Accepted", declined: "Declined", expired: "Expired" };
const color: Record<OfferState, string> = { draft: "text-muted-foreground", sent: "text-warning", accepted: "text-success", declined: "text-destructive", expired: "text-destructive" };

/** Offer letter progress. Draft can be sent, sent can be withdrawn; the state is written out. */
function OfferStatusCard({ candidate, role, salary, state = "draft", expires, onSend, onWithdraw, className }: OfferStatusCardProps) {
  const [st, setSt] = React.useState(state);
  const [withdrawn, setW] = React.useState(false);
  React.useEffect(() => { setSt(state); setW(false); }, [state]);
  return (
    <section aria-label={`Offer for ${candidate}`} className={cn(card, "w-full max-w-md space-y-2", className)}>
      <header><h3 className="text-sm font-semibold text-foreground">{candidate}</h3><p className="text-xs text-muted-foreground">{role}{salary ? `, ${salary}` : ""}</p></header>
      <p role="status" className={cn("text-sm font-medium", withdrawn ? "text-muted-foreground" : color[st])}>{withdrawn ? "Withdrawn" : words[st]}{st === "sent" && expires && !withdrawn ? `, expires ${expires}` : ""}</p>
      {st === "draft" && <button type="button" className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setSt("sent"); onSend?.(); }}>Send offer</button>}
      {st === "sent" && !withdrawn && <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => { setW(true); onWithdraw?.(); }}>Withdraw offer</button>}
    </section>
  );
}

export { OfferStatusCard };
