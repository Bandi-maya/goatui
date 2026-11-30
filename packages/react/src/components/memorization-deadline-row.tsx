"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MemorizationDeadlineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  piece?: string;
  deadline?: string;
  offBook?: boolean;
  onOffBookChange?: (offBook: boolean) => void;
}

/** Memorization deadline row: the date a piece must be sung from memory, with an off-book toggle. */
export const MemorizationDeadlineRow = React.forwardRef<HTMLDivElement, MemorizationDeadlineRowProps>(function MemorizationDeadlineRow(
  { className, piece = "Locus iste, Bruckner", deadline = "Off book by 14 Dec", offBook = false, onOffBookChange, ...props }, ref
) {
  const [on, setOn] = React.useState(offBook);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{piece}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{deadline}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onOffBookChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Off book" : "Mark off book"}</button>
    </div>
  );
});
