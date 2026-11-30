"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DonationSlotState = "open" | "booked" | "full";

export interface DonationSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Slot time text, for example 10:30 am. */
  time: string;
  /** Site name. */
  site: string;
  /** Beds left in the slot. */
  bedsLeft: number;
  /** Slot state. */
  state: DonationSlotState;
  /** Called when Book slot is pressed, shown while the slot is open. */
  onBook?: () => void;
  /** Called when Cancel booking is pressed, shown while the slot is booked. */
  onCancel?: () => void;
}

/** A donation appointment slot row. Time, site, beds left in words (3 beds left, Last bed, Slot full), a state with a frame from the success, warning and plain tokens, and Book slot or Cancel booking buttons. The parent keeps the booking. */
const DonationSlotRow = React.forwardRef<HTMLDivElement, DonationSlotRowProps>(({ time, site, bedsLeft, state, onBook, onCancel, className, ...props }, ref) => {
  const word = state === "booked" ? "Booked for you" : state === "full" ? "Slot full" : bedsLeft === 1 ? "Last bed" : `${bedsLeft} beds left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", state === "booked" ? "border-success" : state === "full" ? "border-border" : bedsLeft === 1 ? "border-warning" : "border-primary", className)} {...props}>
      <p className="min-w-[5rem] shrink-0 whitespace-nowrap text-base font-bold tabular-nums text-foreground">{time}</p>
      <div className="min-w-[8rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{site}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "booked" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p></div>
      {state === "open" && <button type="button" onClick={onBook} className="min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Book slot</button>}
      {state === "booked" && <button type="button" onClick={onCancel} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Cancel booking</button>}
    </div>
  );
});
DonationSlotRow.displayName = "DonationSlotRow";

export { DonationSlotRow };
