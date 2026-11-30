"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VendorStatus = "contacted" | "quoted" | "booked";

export interface VendorBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  vendor: string;
  /** What they do, for example Florist. */
  role: string;
  status: VendorStatus;
  /** Price text, for example $1,800. */
  price: string;
  /** Deposit note, for example Deposit paid or Deposit due 3 Mar. */
  deposit?: string;
  /** Called when the action button is pressed. */
  onAction?: () => void;
}

const S: Record<VendorStatus, { word: string; action: string }> = { contacted: { word: "Contacted", action: "Ask for quote" }, quoted: { word: "Quote in", action: "Book" }, booked: { word: "Booked", action: "View contract" } };

/** A vendor booking row. The vendor and role, a status in words (Contacted, Quote in, Booked) drawn as one, two or three filled steps, the price and deposit note, and one action button that fits the status. */
const VendorBookingRow = React.forwardRef<HTMLDivElement, VendorBookingRowProps>(({ vendor, role, status, price, deposit, onAction, className, ...props }, ref) => {
  const step = status === "contacted" ? 1 : status === "quoted" ? 2 : 3;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 p-3", status === "booked" ? "border-foreground" : "border-border", "bg-card", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-foreground">{vendor}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        <p className="text-sm font-semibold tabular-nums text-foreground">{price}</p>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span aria-hidden className="flex gap-1">{[1, 2, 3].map((i) => <span key={i} className={cn("h-2 w-5 rounded-sm border", i <= step ? "border-foreground bg-foreground" : "border-dashed border-border")} />)}</span>
        <span className="text-xs font-semibold text-foreground">{S[status].word}</span>
        {deposit && <span className="text-xs text-muted-foreground">{deposit}</span>}
      </div>
      <button type="button" onClick={onAction} className="mt-2 min-h-10 w-full rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{S[status].action}</button>
    </div>
  );
});
VendorBookingRow.displayName = "VendorBookingRow";

export { VendorBookingRow };
