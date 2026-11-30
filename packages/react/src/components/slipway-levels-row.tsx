"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayLevelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Water level in metres. */
  level: number;
  /** Low mark of the band the desk lists, in metres. */
  low: number;
  /** High mark of the band the desk lists, in metres. */
  high: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A water level row. A tall gauge with the band between the low and high marks as a heavy block and a marker for the level, and a line in words (Level 2.4 m, within the 1.8 to 3.0 m marks, or Level 3.3 m, 0.3 m above the 3.0 m high mark, or Level 1.5 m, 0.3 m below the 1.8 m low mark). The frame turns to the warning token outside the band. Levels are props from the desk, nothing is advised. */
const SlipwayLevelsRow = React.forwardRef<HTMLDivElement, SlipwayLevelsRowProps>(({ level, low, high, className, ...props }, ref) => {
  const out = level < low || level > high;
  const lo = Math.min(level, low) - (high - low) * 0.3;
  const hi = Math.max(level, high) + (high - low) * 0.3;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex gap-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-20 w-6 shrink-0 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-x-0 bg-foreground opacity-60" style={{ bottom: pc(low), top: `calc(100% - ${pc(high)})` }} /><span className="absolute -inset-x-1 h-1 rounded-md bg-foreground" style={{ bottom: `calc(${pc(level)} - 2px)` }} /></div>
      <div className="flex flex-1 items-center"><p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{level > high ? `Level ${level.toFixed(1)} m, ${(level - high).toFixed(1)} m above the ${high.toFixed(1)} m high mark` : level < low ? `Level ${level.toFixed(1)} m, ${(low - level).toFixed(1)} m below the ${low.toFixed(1)} m low mark` : `Level ${level.toFixed(1)} m, within the ${low.toFixed(1)} to ${high.toFixed(1)} m marks`}</p></div>
    </div>
  );
});
SlipwayLevelsRow.displayName = "SlipwayLevelsRow";

export { SlipwayLevelsRow };
