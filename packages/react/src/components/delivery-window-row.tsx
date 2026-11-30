"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeliveryWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  supplier: string;
  /** What is coming, for example Produce, 4 crates. */
  goods: string;
  /** Window start, for example 07:00. */
  from: string;
  /** Window end, for example 09:00. */
  to: string;
  state: "scheduled" | "arriving" | "received" | "late";
  /** Minutes late, when late. */
  lateBy?: number;
  onReceive?: () => void;
}

const W = { scheduled: "Scheduled", arriving: "Arriving now", received: "Received", late: "Late" };

/** A supplier delivery window row. Supplier and goods, the window as from to, a state word (Scheduled, Arriving now, Received, Late with minutes) with a mark, and a Receive button while it is arriving or late. */
const DeliveryWindowRow = React.forwardRef<HTMLDivElement, DeliveryWindowRowProps>(({ supplier, goods, from, to, state, lateBy, onReceive, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border p-3", state === "late" ? "border-2 border-dashed border-foreground" : state === "arriving" ? "border-2 border-foreground" : "border-border", className)} {...props}>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{supplier}</p><p className="truncate text-xs text-muted-foreground">{goods}</p><p className="text-xs text-foreground"><span className="font-semibold tabular-nums">{from} to {to}</span>, {state === "received" && <svg aria-hidden viewBox="0 0 20 20" className="inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{state === "late" && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{W[state]}{state === "late" && lateBy ? ` by ${lateBy} min` : ""}</p></div>
    {(state === "arriving" || state === "late") && <button type="button" onClick={onReceive} aria-label={`Receive ${supplier}`} className="min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Receive</button>}
  </div>
));
DeliveryWindowRow.displayName = "DeliveryWindowRow";

export { DeliveryWindowRow };
