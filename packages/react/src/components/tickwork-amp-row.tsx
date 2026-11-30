"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkAmpRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Measured balance amplitude in degrees. */
  degrees: number;
  /** Amplitude in degrees the bench counts as the lowest acceptable. */
  minDegrees: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A balance amplitude row. A bar from 0 to 360 degrees with a mark at the lowest acceptable amplitude, and the state in words (Amplitude 262 degrees, above the 220 degree mark, or below it). The frame turns to the warning token below the mark. Readings and the mark are props from the bench, nothing is advised. */
const TickworkAmpRow = React.forwardRef<HTMLDivElement, TickworkAmpRowProps>(({ degrees, minDegrees, className, ...props }, ref) => {
  const low = degrees < minDegrees;
  const p = (v: number) => `${Math.min(100, Math.max(0, (v / 360) * 100))}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[low ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Amplitude" aria-valuemin={0} aria-valuemax={360} aria-valuenow={Math.min(360, degrees)} className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: p(degrees) }} /><span aria-hidden className="absolute -top-1 h-6 w-0.5 bg-foreground" style={{ left: p(minDegrees) }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>0</span><span>360 degrees</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Amplitude ${degrees} degrees, ${low ? "below" : "above"} the ${minDegrees} degree mark`}</p>
    </div>
  );
});
TickworkAmpRow.displayName = "TickworkAmpRow";

export { TickworkAmpRow };
