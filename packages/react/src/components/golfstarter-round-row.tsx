"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterRoundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the group has been out. */
  elapsed: number;
  /** Target minutes for the round. */
  targetMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A round time row. A bar for the target round with a heavy mark at its end and the minutes out filled, and a line in words (Out 120 of 240 min, 120 left, or Out 260 min, 20 over the 240 min target). The frame turns to the warning token past the target. Minutes are props from the hut, nothing is advised. */
const GolfstarterRoundRow = React.forwardRef<HTMLDivElement, GolfstarterRoundRowProps>(({ elapsed, targetMin, className, ...props }, ref) => {
  const over = elapsed > targetMin;
  const span = Math.max(elapsed, targetMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(elapsed / span) * 100}%` }} /><span className="absolute -inset-y-1 w-1 rounded-md bg-foreground" style={{ left: `calc(${(targetMin / span) * 100}% - 2px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Out ${elapsed} min, ${elapsed - targetMin} over the ${targetMin} min target` : `Out ${elapsed} of ${targetMin} min, ${targetMin - elapsed} left`}</p>
    </div>
  );
});
GolfstarterRoundRow.displayName = "GolfstarterRoundRow";

export { GolfstarterRoundRow };
