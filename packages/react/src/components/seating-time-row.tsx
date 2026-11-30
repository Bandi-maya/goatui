"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SeatingTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  time?: string;
  table?: string;
  length?: string;
  full?: boolean;
  onChoose?: () => void;
}

/** Seating time row: a sitting with its table and length. Open sittings can be chosen, full ones cannot. */
export const SeatingTimeRow = React.forwardRef<HTMLDivElement, SeatingTimeRowProps>(function SeatingTimeRow(
  { className, time = "Fri 5 Dec, 7:00 PM sitting", table = "Long table by the window", length = "Runs about 90 minutes", full = false, onChoose, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{time}</p>
        <p className="break-words text-xs text-muted-foreground">{table}</p>
        <p className="break-words text-xs text-muted-foreground">{length}</p>
      </div>
      {full ? (
        <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-border bg-muted text-muted-foreground")}>Full</span>
      ) : (
        <button type="button" onClick={onChoose} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Choose</button>
      )}
    </div>
  );
});
