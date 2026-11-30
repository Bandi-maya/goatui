"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireHireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the bike has been out. */
  minutes: number;
  /** Minutes in the paid block. */
  blockMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hire block row. A bar with a mark at the paid block and the minutes out filled, and a line in words (Hired 45 of 60 min, 15 left, or Hired 75 min, 15 over the 60 min block). The frame turns to the warning token past the block. Minutes are props from the kiosk, nothing is charged. */
const BikehireHireRow = React.forwardRef<HTMLDivElement, BikehireHireRowProps>(({ minutes, blockMin, className, ...props }, ref) => {
  const over = minutes > blockMin;
  const span = Math.max(minutes, blockMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(minutes / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(blockMin / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Hired ${minutes} min, ${minutes - blockMin} over the ${blockMin} min block` : `Hired ${minutes} of ${blockMin} min, ${blockMin - minutes} left`}</p>
    </div>
  );
});
BikehireHireRow.displayName = "BikehireHireRow";

export { BikehireHireRow };
