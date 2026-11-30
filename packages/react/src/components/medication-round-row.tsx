"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MedicationRoundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Round name, for example Morning round. */
  round: string;
  /** Planned time text, for example 8:00 am. */
  time: string;
  /** Number of items on the round. */
  items: number;
  /** Whether the round is finished. */
  given: boolean;
  /** Minutes until the planned time. Zero or negative means due or late. Supplied by the parent. */
  minutesUntil: number;
}

/** A medication round time row. The round, its time and item count, and a state in words (Given, Due now, Late by 15 min, In 45 min) with a solid, dashed or plain frame. The parent keeps the clock. */
const MedicationRoundRow = React.forwardRef<HTMLDivElement, MedicationRoundRowProps>(({ round, time, items, given, minutesUntil, className, ...props }, ref) => {
  const late = !given && minutesUntil < 0, due = !given && minutesUntil === 0;
  const word = given ? "Given" : late ? `Late by ${-minutesUntil} min` : due ? "Due now" : `In ${minutesUntil} min`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-foreground" : due ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <p className="min-w-[4.5rem] shrink-0 whitespace-nowrap text-sm font-bold tabular-nums text-foreground">{time}</p>
      <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{round}</p><p className="text-xs text-muted-foreground">{items} {items === 1 ? "item" : "items"}</p></div>
      <p role="status" className={cn("inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", given ? "border-border bg-muted text-foreground" : late ? "border-foreground bg-foreground text-background" : due ? "border-dashed border-foreground text-foreground" : "border-border text-foreground")}>{given && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
    </div>
  );
});
MedicationRoundRow.displayName = "MedicationRoundRow";

export { MedicationRoundRow };
