"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkRateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Measured rate in seconds a day, positive when the watch gains. */
  secondsPerDay: number;
  /** Seconds a day either side of zero the bench counts as within. */
  tolerance: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A timing rate row. A scale with zero at the middle, the band inside the tolerance outlined and a marker for the measured rate, and the state in words (Gains 4 s a day, within 6 s, or Loses 9 s a day, outside 6 s). The frame turns to the warning token outside the band. Readings and the band are props from the bench, nothing is advised. */
const TickworkRateRow = React.forwardRef<HTMLDivElement, TickworkRateRowProps>(({ secondsPerDay, tolerance, className, ...props }, ref) => {
  const ok = Math.abs(secondsPerDay) <= tolerance;
  const span = Math.max(tolerance * 2, Math.abs(secondsPerDay) * 1.1, 1);
  const at = (v: number) => `${50 + (v / span) * 50}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <div aria-hidden className="relative h-6 w-full"><span className="absolute top-2.5 h-0.5 w-full bg-foreground" /><span className="absolute top-0.5 h-5 rounded-md border-2 border-foreground" style={{ left: at(-tolerance), width: `${(tolerance / span) * 100}%` }} /><span className="absolute top-0 h-6 w-3 -translate-x-1/2 rounded-md border-2 border-foreground bg-foreground" style={{ left: at(secondsPerDay) }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>Loses</span><span>0</span><span>Gains</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{secondsPerDay === 0 ? `On time, within ${tolerance} s` : `${secondsPerDay > 0 ? "Gains" : "Loses"} ${Math.abs(secondsPerDay)} s a day, ${ok ? "within" : "outside"} ${tolerance} s`}</p>
    </div>
  );
});
TickworkRateRow.displayName = "TickworkRateRow";

export { TickworkRateRow };
