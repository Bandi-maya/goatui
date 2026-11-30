"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShowroomSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Showroom name. */
  store: string;
  /** Day text. */
  day: string;
  /** Time text. */
  time: string;
  /** Visits left in the slot. Supplied by the parent. */
  left: number;
  /** Whether this visit is booked. */
  booked?: boolean;
  /** Called when Reserve is pressed. */
  onReserve?: () => void;
}

/** A showroom visit slot row. Store, day and time, the state in words (3 places left, Only 1 place left, Full, Booked) with a frame from the plain, warning and primary tokens, and a Reserve button that is hidden when booked or full. Place counts are props. */
const ShowroomSlotRow = React.forwardRef<HTMLDivElement, ShowroomSlotRowProps>(({ store, day, time, left, booked = false, onReserve, className, ...props }, ref) => {
  const full = left <= 0;
  const few = !full && left <= 2;
  const word = booked ? "Booked" : full ? "Full" : few ? `Only ${left} ${left === 1 ? "place" : "places"} left` : `${left} places left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", booked ? "border-primary" : few ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{store}</p><p className="text-xs text-muted-foreground">{day}, {time}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{booked && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p></div>
      {!booked && !full && onReserve && <button type="button" onClick={onReserve} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Reserve</button>}
    </div>
  );
});
ShowroomSlotRow.displayName = "ShowroomSlotRow";

export { ShowroomSlotRow };
