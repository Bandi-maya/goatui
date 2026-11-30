"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BaggageDropDeskRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  desk?: string;
  minutesToClose?: number;
  queueNote?: string;
}

/** Baggage drop desk row: a bag drop desk, how long until it closes for the flight, and a queue note. */
export const BaggageDropDeskRow = React.forwardRef<HTMLDivElement, BaggageDropDeskRowProps>(function BaggageDropDeskRow(
  { className, desk = "Bag drop, desks 40 to 48", minutesToClose = 55, queueNote = "Short queue", ...props }, ref
) {
  const closed = minutesToClose <= 0;
  const soon = !closed && minutesToClose <= 30;
  const label = closed ? "Closed" : `Closes in ${minutesToClose} min`;
  const tone = closed ? "border-destructive/40 bg-destructive/10 text-destructive" : soon ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{desk}</p>
        <p className="break-words text-xs text-muted-foreground">{queueNote}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums", tone)}>{label}</span>
    </div>
  );
});
