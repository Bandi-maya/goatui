"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopToursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Farm tour slots with places booked. */
  slots: HoneyshopTour[];
}

export interface HoneyshopTour {
  id: string;
  /** Slot as written, such as 10 am. */
  label: string;
  /** Places booked. */
  booked: number;
  /** Places in the slot. */
  places: number;
}

/** A farm tour slots row. A line for each slot with a square for each place, solid when booked and an outline when free, and a line in words (Tours 2 slots, 7 of 12 places booked). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopToursRow = React.forwardRef<HTMLDivElement, HoneyshopToursRowProps>(({ slots, className, ...props }, ref) => {
  const booked = slots.reduce((a, s) => a + s.booked, 0);
  const places = slots.reduce((a, s) => a + s.places, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{slots.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0">{s.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(s.places, 16) }, (_, i) => (<span key={i} className={cn("block h-4 w-4 rounded-sm border-2 border-foreground", i < s.booked ? "bg-foreground" : "bg-card")} />))}</span><span className="shrink-0">{`${s.booked} of ${s.places}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{slots.length === 0 ? "Tours none listed" : `Tours ${slots.length} ${slots.length === 1 ? "slot" : "slots"}, ${booked} of ${places} places booked`}</p>
    </div>
  );
});
HoneyshopToursRow.displayName = "HoneyshopToursRow";

export { HoneyshopToursRow };
