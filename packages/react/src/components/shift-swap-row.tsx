"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShiftSwapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Person asking, for example Dana. */
  from: string;
  /** Person taking it, optional. */
  to?: string;
  /** Shift text, for example Sat 17:00 to 23:00, Grill. */
  shift: string;
  status: "pending" | "approved" | "declined";
  onApprove?: () => void;
  onDecline?: () => void;
}

const W = { pending: "Waiting for a manager", approved: "Approved", declined: "Declined" };

/** A shift swap request row. Who asks and who takes it, the shift, a status in words, and Approve and Decline buttons while pending. Declined rows are struck through and marked. */
const ShiftSwapRow = React.forwardRef<HTMLDivElement, ShiftSwapRowProps>(({ from, to, shift, status, onApprove, onDecline, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
    <p className="text-sm font-semibold text-foreground">{from} <span aria-label="swaps with" className="inline-block align-middle"><svg aria-hidden viewBox="0 0 20 20" className="inline h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></span> {to ?? "Anyone"}</p>
    <p className={cn("text-sm text-foreground", status === "declined" && "line-through")}>{shift}</p>
    <p className="mt-1 text-xs font-semibold text-foreground">{W[status]}</p>
    {status === "pending" && <div className="mt-2 flex gap-2"><button type="button" onClick={onApprove} className="min-h-10 flex-1 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Approve</button><button type="button" onClick={onDecline} className="min-h-10 flex-1 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Decline</button></div>}
  </div>
));
ShiftSwapRow.displayName = "ShiftSwapRow";

export { ShiftSwapRow };
