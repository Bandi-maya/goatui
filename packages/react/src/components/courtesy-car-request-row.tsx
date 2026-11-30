"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CourtesyCarRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  carClass?: string;
  dates?: string;
  requested?: boolean;
  onRequestedChange?: (requested: boolean) => void;
}

/** Courtesy car request row: the loan car class and dates, with a request toggle. */
export const CourtesyCarRequestRow = React.forwardRef<HTMLDivElement, CourtesyCarRequestRowProps>(function CourtesyCarRequestRow(
  { className, carClass = "Compact hatchback, manual", dates = "Wed 3 Dec to Fri 5 Dec", requested = false, onRequestedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(requested);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{carClass}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{dates}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onRequestedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-primary bg-primary/10 text-primary", FOCUS_RING)}>{on ? "Requested" : "Request"}</button>
    </div>
  );
});
