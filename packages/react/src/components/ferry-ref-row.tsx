"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FerryBookingStatus = "confirmed" | "on-hold" | "cancelled";

export interface FerryRefRowProps extends Omit<Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked">, "onCopy"> {
  /** Booking reference. */
  reference: string;
  /** Booking status, set by the operator. */
  status: FerryBookingStatus;
  /** Who and what is booked, for example 2 adults, 1 car. */
  summary?: string;
  /** Called with the reference when Copy is pressed. */
  onCopyRef?: (reference: string) => void;
}

const BW: Record<FerryBookingStatus, string> = { confirmed: "Confirmed", "on-hold": "On hold", cancelled: "Cancelled" };
const BB: Record<FerryBookingStatus, string> = { confirmed: "border-success", "on-hold": "border-warning", cancelled: "border-destructive" };

/** A booking reference row. The reference in separate cells, the status in words (Confirmed, On hold, Cancelled) with a success, warning or destructive frame, the booking summary and a Copy button that reads Copied after it is pressed. The status is a prop, nothing is looked up. */
const FerryRefRow = React.forwardRef<HTMLDivElement, FerryRefRowProps>(({ reference, status, summary, onCopyRef, className, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", BB[status], className)} {...props}>
      <p className="text-xs text-muted-foreground">Booking reference</p>
      <div aria-label={`Reference ${reference.split("").join(" ")}`} role="img" className="mt-1 flex flex-wrap gap-1">{reference.split("").map((ch, i) => <span key={i} aria-hidden className="flex h-8 w-6 items-center justify-center rounded-md border-2 border-border font-mono text-sm font-semibold text-foreground">{ch}</span>)}</div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{status === "confirmed" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{BW[status]}{summary ? `, ${summary}` : ""}</p><button type="button" onClick={() => { setCopied(true); onCopyRef?.(reference); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{copied ? "Copied" : "Copy"}</button></div>
    </div>
  );
});
FerryRefRow.displayName = "FerryRefRow";

export { FerryRefRow };
