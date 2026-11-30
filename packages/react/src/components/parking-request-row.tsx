"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ParkingState = "requested" | "approved" | "waitlist" | "declined";

export interface ParkingRequestRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  /** Day text, for example Tue 3 Dec. */
  date: string;
  plate: string;
  state: ParkingState;
  /** Spot label once approved. */
  spot?: string;
  /** Place in the queue while on the waitlist. */
  position?: number;
  onCancel?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A parking request for one day. Date, plate and the state in words: Requested, Approved with the spot, Waitlist with the queue place, or Declined. Each state has its own mark and a Cancel button is offered. */
const ParkingRequestRow = React.forwardRef<HTMLLIElement, ParkingRequestRowProps>(({ date, plate, state, spot, position, onCancel, className, ...props }, ref) => {
  const text = state === "approved" ? `Approved${spot ? `, spot ${spot}` : ""}` : state === "waitlist" ? `Waitlist${position ? `, number ${position}` : ""}` : state === "declined" ? "Declined" : "Requested";
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card p-3", state === "approved" ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{date}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{state === "approved" ? <path d="M4 10.5l4 4 8-9" /> : state === "declined" ? <path d="M5 5l10 10M15 5L5 15" /> : state === "waitlist" ? <path d="M5 4h10M5 16h10M6 4c0 4 8 4 8 12M14 4c0 4-8 4-8 12" /> : <circle cx="10" cy="10" r="6" />}</svg><span className="font-semibold text-foreground">{text}</span></p>
      </div>
      <span className="shrink-0 rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-semibold tabular-nums tracking-wider text-foreground">{plate}</span>
      {onCancel && state !== "declined" && <button type="button" aria-label={`Cancel parking for ${date}`} onClick={onCancel} className={cn("min-h-10 shrink-0 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Cancel</button>}
    </li>
  );
});
ParkingRequestRow.displayName = "ParkingRequestRow";

export { ParkingRequestRow };
