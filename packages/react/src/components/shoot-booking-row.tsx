"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ShootBookingState = "enquiry" | "deposit-due" | "booked" | "shot" | "cancelled";

export interface ShootBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Client or project name. */
  client: string;
  /** Shoot type, for example Family portraits. */
  kind: string;
  /** Date and time text. */
  when: string;
  /** Booking state. */
  state: ShootBookingState;
  /** Called when Send deposit link is pressed, shown while the deposit is due. */
  onSendDeposit?: () => void;
}

const S: Record<ShootBookingState, { word: string; cls: string }> = {
  enquiry: { word: "Enquiry, not confirmed", cls: "border-dashed border-primary" },
  "deposit-due": { word: "Deposit due", cls: "border-warning" },
  booked: { word: "Booked", cls: "border-success" },
  shot: { word: "Shot, ready to edit", cls: "border-primary" },
  cancelled: { word: "Cancelled", cls: "border-destructive" },
};

/** A shoot booking row. Client, shoot type, date and time, a state in words (Enquiry, Deposit due, Booked, Shot, Cancelled) with a frame from the primary, warning, success and destructive tokens, and a Send deposit link button while the deposit is due. */
const ShootBookingRow = React.forwardRef<HTMLDivElement, ShootBookingRowProps>(({ client, kind, when, state, onSendDeposit, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", S[state].cls, className)} {...props}>
    <div className="min-w-[10rem] flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{client}</p>
      <p className="text-xs text-muted-foreground">{kind}, {when}</p>
      <p role="status" className={cn("mt-1 inline-flex rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold text-foreground", S[state].cls)}>{S[state].word}</p>
    </div>
    {state === "deposit-due" && <button type="button" onClick={onSendDeposit} className="min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Send deposit link</button>}
  </div>
));
ShootBookingRow.displayName = "ShootBookingRow";

export { ShootBookingRow };
