"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CampsiteBookingState = "held" | "confirmed" | "waitlist" | "cancelled";

export interface CampsiteBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Campsite name. */
  site: string;
  /** Dates text, for example 12 to 15 Jun. */
  dates: string;
  /** Number of nights. */
  nights: number;
  /** Total price in whole currency units. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Booking state. */
  state: CampsiteBookingState;
  /** Called when Confirm booking is pressed, shown only while the booking is held. */
  onConfirm?: () => void;
}

const MARK: Record<CampsiteBookingState, { word: string; cls: string }> = {
  held: { word: "Held, not paid yet", cls: "border-warning" },
  confirmed: { word: "Confirmed", cls: "border-success" },
  waitlist: { word: "On the waitlist", cls: "border-dashed border-primary" },
  cancelled: { word: "Cancelled", cls: "border-destructive" },
};

/** A campsite booking row. Site, dates with nights, total price, a state in words (Held, Confirmed, On the waitlist, Cancelled) with a coloured frame from the success, warning, primary and destructive tokens, and a Confirm booking button while held. */
const CampsiteBookingRow = React.forwardRef<HTMLDivElement, CampsiteBookingRowProps>(({ site, dates, nights, price, currency = "$", state, onConfirm, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", MARK[state].cls, className)} {...props}>
    <div className="min-w-[10rem] flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{site}</p>
      <p className="text-xs text-muted-foreground">{dates}, {nights} {nights === 1 ? "night" : "nights"}, {currency}{price}</p>
      <p role="status" className={cn("mt-1 inline-flex rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold text-foreground", MARK[state].cls)}>{MARK[state].word}</p>
    </div>
    {state === "held" && <button type="button" onClick={onConfirm} className="min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Confirm booking</button>}
  </div>
));
CampsiteBookingRow.displayName = "CampsiteBookingRow";

export { CampsiteBookingRow };
