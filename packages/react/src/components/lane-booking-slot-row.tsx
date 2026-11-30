"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LaneBookingSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day text. */
  day: string;
  /** Start time text. */
  time: string;
  /** Length text, for example 1 hour. */
  length: string;
  /** Lanes left at this time. Supplied by the parent. */
  lanesLeft: number;
  /** Lanes left at or under which it warns. Defaults to 2. */
  lowAt?: number;
  /** Controlled selected state. */
  selected?: boolean;
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean;
  /** Called when the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
}

/** A lane booking slot row. Day, time and length, the lanes left in words (6 lanes left, Only 1 lane left, Fully booked) and a Choose slot toggle with aria-pressed that is disabled when fully booked. Controlled or uncontrolled. */
const LaneBookingSlotRow = React.forwardRef<HTMLDivElement, LaneBookingSlotRowProps>(({ day, time, length, lanesLeft, lowAt = 2, selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const full = lanesLeft <= 0;
  const on = !full && (selected ?? inner);
  const flip = () => { const n = !on; if (selected === undefined) setInner(n); onSelectedChange?.(n); };
  const low = !full && lanesLeft <= lowAt;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : low ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{day}, {time}</p><p className="text-xs text-muted-foreground">{length}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Selected" : full ? "Fully booked" : low ? `Only ${lanesLeft} ${lanesLeft === 1 ? "lane" : "lanes"} left` : `${lanesLeft} lanes left`}</p></div>
      <button type="button" aria-pressed={on} disabled={full} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Selected, undo" : "Choose slot"}</button>
    </div>
  );
});
LaneBookingSlotRow.displayName = "LaneBookingSlotRow";

export { LaneBookingSlotRow };
