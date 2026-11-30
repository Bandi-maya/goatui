"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/event-utils";

export interface TransferTicketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSubmit"> {
  ticketLabel: string;
  status?: "idle" | "pending" | "accepted";
  /** Who the ticket was sent to, for pending and accepted states. */
  recipient?: string;
  onTransfer?: (email: string) => void;
  onCancelTransfer?: () => void;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Send a ticket to someone by email. States are written: not sent, waiting for them to accept, or accepted. */
const TransferTicketRow = React.forwardRef<HTMLDivElement, TransferTicketRowProps>(({ ticketLabel, status = "idle", recipient, onTransfer, onCancelTransfer, className, ...props }, ref) => {
  const [email, setEmail] = React.useState("");
  const [bad, setBad] = React.useState(false);
  const id = React.useId();
  const send = () => {
    const v = email.trim();
    if (!EMAIL.test(v)) { setBad(true); return; }
    setBad(false);
    onTransfer?.(v);
  };
  return (
    <div ref={ref} role="group" aria-label={`Transfer ${ticketLabel}`} className={cn("w-full max-w-[460px] rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold">{ticketLabel}</p>
      {status === "idle" ? (
        <div className="mt-2 flex gap-2">
          <input id={id} type="email" aria-label="Recipient email" aria-invalid={bad} aria-describedby={bad ? `${id}-e` : undefined} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="friend@example.com" className={cn("min-h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm", focusRing)} />
          <button type="button" onClick={send} className={cn("min-h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground", focusRing)}>Send ticket</button>
        </div>
      ) : (
        <div className="mt-1 flex items-center gap-3 text-sm">
          <p role="status" className="flex-1 text-muted-foreground">{status === "pending" ? `Waiting for ${recipient ?? "them"} to accept` : `Accepted by ${recipient ?? "recipient"}`}</p>
          {status === "pending" && onCancelTransfer ? <button type="button" onClick={onCancelTransfer} className={cn("min-h-11 rounded-full bg-secondary px-4 font-semibold text-secondary-foreground", focusRing)}>Cancel transfer</button> : null}
        </div>
      )}
      {bad && status === "idle" ? <p id={`${id}-e`} role="alert" className="mt-1 text-xs text-destructive">Enter a valid email address.</p> : null}
    </div>
  );
});
TransferTicketRow.displayName = "TransferTicketRow";

export { TransferTicketRow };
