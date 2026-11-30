"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TicketTransferCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onTransfer"> {
  eventName?: string;
  seat?: string;
  recipientEmail?: string;
  defaultRecipientEmail?: string;
  onTransfer?: (email: string) => void;
  onCancel?: () => void;
  transferLabel?: string;
  warning?: string;
}

/** Ticket transfer card: send a ticket to someone by email, with an irreversibility warning. */
export const TicketTransferCardWorker = React.forwardRef<HTMLDivElement, TicketTransferCardPropsWorker>(function TicketTransferCardWorker(
  { className, eventName, seat, recipientEmail, defaultRecipientEmail = "", onTransfer, onCancel, transferLabel = "Transfer ticket", warning = "Transfers are final. The ticket moves to the recipient immediately.", ...props }, ref
) {
  const isControlled = recipientEmail !== undefined;
  const [inner, setInner] = React.useState(defaultRecipientEmail);
  const email = isControlled ? recipientEmail! : inner;
  const valid = /.+@.+\..+/.test(email);

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground">Transfer ticket</h3>
      {(eventName || seat) && (
        <p className="mt-0.5 text-sm text-muted-foreground">{eventName}{eventName && seat && " · "}<span className="tabular-nums">{seat}</span></p>
      )}
      <div className="mt-4">
        <label htmlFor="transfer-email" className="block text-sm font-medium text-foreground">Recipient email</label>
        <input
          id="transfer-email"
          type="email"
          value={email}
          onChange={(e) => { if (!isControlled) setInner(e.target.value); }}
          placeholder="friend@example.com"
          className={cn("mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        />
      </div>
      <p className="mt-2 text-xs text-warning">{warning}</p>
      <div className="mt-4 flex justify-end gap-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className={cn("rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>Cancel</button>
        )}
        <button
          type="button"
          disabled={!valid}
          onClick={() => onTransfer?.(email)}
          className={cn("min-h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
        >
          {transferLabel}
        </button>
      </div>
    </div>
  );
});
