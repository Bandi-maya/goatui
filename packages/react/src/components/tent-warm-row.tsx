"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentWarmRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Comfort rating of the bag in degrees Celsius. */
  comfortC: number;
  /** Night low in degrees Celsius, from the forecast the desk is given. */
  nightLowC: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A comfort rating row. A scale in degrees with a solid mark for the comfort rating and a ring for the night low, and the gap in words (Comfort -2 C, night low -5 C, 3 C below comfort, or 4 C above comfort). The frame turns to the warning token when the low is below comfort. Figures are props, nothing is advised. */
const TentWarmRow = React.forwardRef<HTMLDivElement, TentWarmRowProps>(({ comfortC, nightLowC, className, ...props }, ref) => {
  const diff = nightLowC - comfortC;
  const below = diff < 0;
  const lo = Math.min(comfortC, nightLowC) - 5;
  const hi = Math.max(comfortC, nightLowC) + 5;
  const at = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[below ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative mt-1 h-5 w-full"><span className="absolute top-2 h-0.5 w-full bg-foreground" /><span className="absolute top-0 h-5 w-3 -translate-x-1/2 rounded-md border-2 border-foreground bg-foreground" style={{ left: at(comfortC) }} /><span className="absolute top-0 h-5 w-3 -translate-x-1/2 rounded-full border-2 border-foreground bg-card" style={{ left: at(nightLowC) }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>{lo} C</span><span>{hi} C</span></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{below ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Comfort ${comfortC} C, night low ${nightLowC} C, ${diff === 0 ? "at comfort" : `${Math.abs(diff)} C ${below ? "below" : "above"} comfort`}`}</p>
    </div>
  );
});
TentWarmRow.displayName = "TentWarmRow";

export { TentWarmRow };
