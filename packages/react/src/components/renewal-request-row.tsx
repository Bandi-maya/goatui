"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RenewalState = "not-sent" | "sent" | "approved" | "declined";

export interface RenewalRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Medicine name and strength text. */
  medicine: string;
  /** Prescribing doctor. */
  doctor: string;
  /** Request state. */
  state: RenewalState;
  /** When the request was sent, for example Mon 2 Dec. */
  sentOn?: string;
  /** Called when Ask doctor to renew is pressed. */
  onRequest?: () => void;
}

/** A doctor renewal request row. Medicine and doctor, a state in words (Not asked yet, Sent on a date, Approved, Declined, call the clinic) with a mark, and an Ask doctor to renew button until it is sent. */
const RenewalRequestRow = React.forwardRef<HTMLDivElement, RenewalRequestRowProps>(({ medicine, doctor, state, sentOn, onRequest, className, ...props }, ref) => {
  const word = state === "not-sent" ? "Not asked yet" : state === "sent" ? `Sent${sentOn ? ` on ${sentOn}` : ""}, waiting for a reply` : state === "approved" ? "Approved" : "Declined, please call the clinic";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", state === "declined" ? "border-foreground" : state === "not-sent" ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{medicine}</p>
        <p className="text-xs text-muted-foreground">Prescribed by {doctor}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", state === "approved" ? "border-foreground bg-foreground text-background" : state === "declined" ? "border-foreground text-foreground" : state === "sent" ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>{state === "approved" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
      </div>
      {state === "not-sent" && <button type="button" onClick={onRequest} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Ask doctor to renew</button>}
    </div>
  );
});
RenewalRequestRow.displayName = "RenewalRequestRow";

export { RenewalRequestRow };
