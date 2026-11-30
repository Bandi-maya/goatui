"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoursSlot {
  /** Days text, for example Mon to Fri. */
  days: string;
  /** Hours text, for example 09:00 to 17:00. */
  hours: string;
}

export interface CollectionHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Office name. */
  office: string;
  /** Opening slots. */
  slots: HoursSlot[];
  /** Whether the office is open now. Supplied by the parent, which keeps the clock. */
  openNow: boolean;
  /** Note, for example Bring photo ID. */
  note?: string;
}

/** A collection office hours row. The office, each slot as days and hours, and Open now or Closed now in words with a success or plain frame and a mark. The parent keeps the clock, nothing is worked out. */
const CollectionHoursRow = React.forwardRef<HTMLDivElement, CollectionHoursRowProps>(({ office, slots, openNow, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", openNow ? "border-success" : "border-border", className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{office}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{openNow && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{openNow ? "Open now" : "Closed now"}</p></div>
    <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-xs">{slots.map((s, i) => <React.Fragment key={`${s.days}-${i}`}><dt className="text-muted-foreground">{s.days}</dt><dd className="font-semibold text-foreground">{s.hours}</dd></React.Fragment>)}</dl>
    {note && <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
CollectionHoursRow.displayName = "CollectionHoursRow";

export { CollectionHoursRow };
