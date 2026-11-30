"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchTripRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the craft has been out. */
  minutes: number;
  /** Minutes in the booking. */
  bookedMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A trip time row. A bar with a mark at the booked minutes and the minutes out filled, and a line in words (Out 40 of 60 min, 20 left, or Out 70 min, 10 over the 60 min booking). The frame turns to the warning token past the booking. Minutes are props from the desk, nothing is advised. */
const PaddlelaunchTripRow = React.forwardRef<HTMLDivElement, PaddlelaunchTripRowProps>(({ minutes, bookedMin, className, ...props }, ref) => {
  const over = minutes > bookedMin;
  const span = Math.max(minutes, bookedMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(minutes / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(bookedMin / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Out ${minutes} min, ${minutes - bookedMin} over the ${bookedMin} min booking` : `Out ${minutes} of ${bookedMin} min, ${bookedMin - minutes} left`}</p>
    </div>
  );
});
PaddlelaunchTripRow.displayName = "PaddlelaunchTripRow";

export { PaddlelaunchTripRow };
