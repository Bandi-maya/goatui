"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterTeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Next tee time in minutes after midnight. */
  teeMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A next tee time row. A big time readout for the tee time with a chip for the minutes to go or past, and a line in words (Tee 09:12, now 09:00, in 12 min, or Tee 09:12, now 09:20, 8 min ago). The frame turns to the warning token once past. The clock is a prop from the hut, nothing is advised. */
const GolfstarterTeeRow = React.forwardRef<HTMLDivElement, GolfstarterTeeRowProps>(({ teeMin, nowMin, className, ...props }, ref) => {
  const past = nowMin > teeMin;
  const diff = Math.abs(teeMin - nowMin);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[past ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex items-baseline gap-2 text-foreground"><span className="text-2xl font-bold tabular-nums">{clock(teeMin)}</span><span className={cn("rounded-md border-2 border-foreground px-1.5 py-0.5 text-xs font-bold", past ? "border-dashed" : "")}>{diff === 0 ? "now" : past ? `${diff} min ago` : `in ${diff} min`}</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{past ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{diff === 0 ? `Tee ${clock(teeMin)}, now ${clock(nowMin)}, now` : past ? `Tee ${clock(teeMin)}, now ${clock(nowMin)}, ${diff} min ago` : `Tee ${clock(teeMin)}, now ${clock(nowMin)}, in ${diff} min`}</p>
    </div>
  );
});
GolfstarterTeeRow.displayName = "GolfstarterTeeRow";

export { GolfstarterTeeRow };
