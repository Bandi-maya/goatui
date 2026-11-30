"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BoardingGateChangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  flight?: string;
  destination?: string;
  fromGate?: string;
  toGate?: string;
  boardsAt?: string;
}

/** Boarding gate change row: the flight, the old gate crossed out, the new gate and the boarding time. */
export const BoardingGateChangeRow = React.forwardRef<HTMLDivElement, BoardingGateChangeRowProps>(function BoardingGateChangeRow(
  { className, flight = "AI 506", destination = "Delhi", fromGate = "B12", toGate = "C4", boardsAt = "Boards 6:25 PM", ...props }, ref
) {
  const changed = fromGate !== toGate;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{flight} to {destination}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{boardsAt}</p>
      </div>
      <div className="shrink-0 text-right">
        {changed ? <p className="text-xs text-muted-foreground line-through">Gate {fromGate}</p> : null}
        <p className={cn("text-lg font-bold tabular-nums", changed ? "text-warning" : "text-foreground")}>Gate {toGate}</p>
        {changed ? <p className="text-[10px] font-semibold uppercase tracking-wide text-warning">Gate changed</p> : null}
      </div>
    </div>
  );
});
