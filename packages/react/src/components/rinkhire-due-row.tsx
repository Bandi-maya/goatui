"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Return time in minutes after midnight. */
  dueMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A skates due back row. A time readout for the return time with the minutes to go or past beside it, and a line in words (Due 17:00, now 16:40, 20 min to go, or Due 17:00, now 17:15, 15 min late). The frame turns to the warning token once late. The clock is a prop from the counter, nothing is advised. */
const RinkhireDueRow = React.forwardRef<HTMLDivElement, RinkhireDueRowProps>(({ dueMin, nowMin, className, ...props }, ref) => {
  const late = nowMin > dueMin;
  const diff = Math.abs(dueMin - nowMin);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex items-baseline gap-2 text-foreground"><span className="text-2xl font-bold tabular-nums">{clock(dueMin)}</span><span className={cn("rounded-md border-2 border-foreground px-1.5 py-0.5 text-xs font-bold", late ? "border-dashed" : "")}>{late ? `${diff} min late` : `${diff} min to go`}</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{late ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `Due ${clock(dueMin)}, now ${clock(nowMin)}, ${diff} min late` : `Due ${clock(dueMin)}, now ${clock(nowMin)}, ${diff} min to go`}</p>
    </div>
  );
});
RinkhireDueRow.displayName = "RinkhireDueRow";

export { RinkhireDueRow };
