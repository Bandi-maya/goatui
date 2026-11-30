"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface TicketTransferCardProps {
  ticket: string;
  event: string;
  onTransfer?: (to: { email: string; name?: string }) => void;
  /** Called when a pending transfer is cancelled. */
  onCancel?: () => void;
  className?: string;
}

/** Give a ticket to someone else. Asks for their email, then confirms once more because the sender loses the ticket; a pending transfer can be cancelled. */
function TicketTransferCard({ ticket, event, onTransfer, onCancel, className }: TicketTransferCardProps) {
  const uid = React.useId();
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [step, setStep] = React.useState<"form" | "confirm" | "pending">("form");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const inp = "min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section aria-label="Transfer ticket" className={cn(card, "w-full max-w-sm space-y-3", className)}>
      <header><h3 className="text-sm font-semibold text-foreground">Transfer {ticket}</h3><p className="text-xs text-muted-foreground">{event}</p></header>
      {step === "form" && (<>
        <div><label htmlFor={`${uid}e`} className="text-sm text-foreground">Recipient email</label><input id={`${uid}e`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inp} /></div>
        <div><label htmlFor={`${uid}n`} className="text-sm text-foreground">Recipient name (optional)</label><input id={`${uid}n`} value={name} onChange={(e) => setName(e.target.value)} className={inp} /></div>
        <button type="button" disabled={!ok} className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")} onClick={() => setStep("confirm")}>Continue</button>
      </>)}
      {step === "confirm" && (<>
        <p role="status" className="text-sm text-foreground">Transfer {ticket} to <b>{name || email}</b>? Your copy stops working once they accept.</p>
        <div className="flex gap-2"><button type="button" className={cn(smallBtn, "flex-1 bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setStep("pending"); onTransfer?.({ email, name: name || undefined }); }}>Transfer ticket</button><button type="button" className={cn(smallBtn, "flex-1 border border-border")} onClick={() => setStep("form")}>Back</button></div>
      </>)}
      {step === "pending" && (<>
        <p role="status" className="text-sm text-warning">Waiting for {name || email} to accept.</p>
        <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => { setStep("form"); onCancel?.(); }}>Cancel transfer</button>
      </>)}
    </section>
  );
}

export { TicketTransferCard };
