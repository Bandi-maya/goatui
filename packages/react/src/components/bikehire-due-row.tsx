"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Return time in minutes after midnight. */
  dueMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A return time row. A day line with a mark for the due time and a mark for the clock, and a line in words (Due 17:30, 20 min left, or Due 17:30, 10 min late). The frame turns to the warning token once late. The clock is a prop from the kiosk, nothing is advised. */
const BikehireDueRow = React.forwardRef<HTMLDivElement, BikehireDueRowProps>(({ dueMin, nowMin, className, ...props }, ref) => {
  const late = nowMin > dueMin;
  const lo = Math.min(dueMin, nowMin) - 30;
  const hi = Math.max(dueMin, nowMin) + 30;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full"><span className="absolute inset-x-0 top-2 border-t-2 border-foreground" /><span className="absolute -top-0.5 h-6 w-0.5 bg-foreground" style={{ left: pc(dueMin) }} /><span className="absolute top-0.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-foreground bg-card" style={{ left: pc(nowMin) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{late ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `Due ${clock(dueMin)}, ${nowMin - dueMin} min late` : `Due ${clock(dueMin)}, ${dueMin - nowMin} min left`}</p>
    </div>
  );
});
BikehireDueRow.displayName = "BikehireDueRow";

export { BikehireDueRow };
