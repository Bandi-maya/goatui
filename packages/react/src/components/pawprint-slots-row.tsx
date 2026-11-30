"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintSlotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Appointments booked. */
  booked: number;
  /** Slots open in the day. */
  slots: number;
}


/** An appointment slots row. A tall bar for each slot, solid and ticked for a booked slot and an outline for an open one, and a line in words (Slots 6 of 10 booked). Counts are props from the desk, display only, nothing is advised. */
const PawprintSlotsRow = React.forwardRef<HTMLDivElement, PawprintSlotsRowProps>(({ booked, slots, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-1">{Array.from({ length: Math.min(slots, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < booked ? "bg-foreground text-background" : "bg-card")}>{i < booked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Slots ${booked} of ${slots} booked`}</p>
    </div>
  );
});
PawprintSlotsRow.displayName = "PawprintSlotsRow";

export { PawprintSlotsRow };
