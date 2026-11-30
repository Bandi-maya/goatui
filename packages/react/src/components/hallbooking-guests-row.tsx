"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingGuestsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Guests booked. */
  guests: number;
  /** Capacity the hall lists. */
  capacity: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A guests booked row. Ten cells for the capacity filled in step with the guests booked, with an extra dashed cell when over, and a line in words (Guests 80 of 100, 20 places left, or Guests 120, 20 over the 100 capacity). The frame turns to the warning token over capacity. Counts are props from the desk, nothing is advised. */
const HallbookingGuestsRow = React.forwardRef<HTMLDivElement, HallbookingGuestsRowProps>(({ guests, capacity, className, ...props }, ref) => {
  const over = guests > capacity;
  const n = capacity > 0 ? Math.min(10, Math.round((guests / capacity) * 10)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}{over ? <span className="h-6 flex-1 rounded-md border-2 border-dashed border-foreground bg-card" /> : null}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Guests ${guests}, ${guests - capacity} over the ${capacity} capacity` : `Guests ${guests} of ${capacity}, ${capacity - guests} places left`}</p>
    </div>
  );
});
HallbookingGuestsRow.displayName = "HallbookingGuestsRow";

export { HallbookingGuestsRow };
