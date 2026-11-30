"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddleTourSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tour name. */
  tour: string;
  /** Departure time text. */
  departs: string;
  /** Length text, for example 2 h 30 min. */
  duration: string;
  /** Spots left. Supplied by the parent. */
  spotsLeft: number;
  /** Spots left at or under which it warns. */
  fewAt?: number;
  /** Called when Choose slot is pressed. */
  onChoose?: () => void;
}

/** A paddle tour departure slot row. Tour, departure and length, spots left in words (6 spots left, Only 2 spots left, Full) with a frame from the success, warning and plain tokens, and a Choose slot button that is disabled when full. */
const PaddleTourSlotRow = React.forwardRef<HTMLDivElement, PaddleTourSlotRowProps>(({ tour, departs, duration, spotsLeft, fewAt = 3, onChoose, className, ...props }, ref) => {
  const full = spotsLeft <= 0, few = !full && spotsLeft <= fewAt;
  const word = full ? "Full" : few ? `Only ${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left` : `${spotsLeft} spots left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", full ? "border-border" : few ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{tour}</p><p className="text-xs text-muted-foreground">Departs {departs}, {duration}</p><p className="mt-0.5 text-xs font-semibold text-foreground">{word}</p></div>
      {onChoose && <button type="button" disabled={full} onClick={onChoose} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Choose slot</button>}
    </div>
  );
});
PaddleTourSlotRow.displayName = "PaddleTourSlotRow";

export { PaddleTourSlotRow };
