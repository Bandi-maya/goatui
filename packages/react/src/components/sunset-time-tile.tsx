"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SunsetTimeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Sunset time text, for example 8:42 pm. */
  sunset: string;
  /** Minutes until sunset. Zero or negative means it has set. Supplied by the parent. */
  minutesUntil: number;
  /** Time to be pitched by, for example 7:45 pm. */
  pitchBy: string;
}

/** A sunset time tile. The sunset time in large type, a state in words (Sun has set, Sunset in 25 min, Sunset in 2 h 10 min), a Set up camp by line, and a warning frame under one hour. */
const SunsetTimeTile = React.forwardRef<HTMLDivElement, SunsetTimeTileProps>(({ sunset, minutesUntil, pitchBy, className, ...props }, ref) => {
  const set = minutesUntil <= 0, soon = !set && minutesUntil < 60;
  const word = set ? "Sun has set" : minutesUntil >= 60 ? `Sunset in ${Math.floor(minutesUntil / 60)} h ${minutesUntil % 60} min` : `Sunset in ${minutesUntil} min`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", set ? "border-destructive" : soon ? "border-warning" : "border-border", className)} {...props}>
      <div className="flex items-center gap-2"><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 15h14M6 15a4 4 0 018 0M10 3v3M4 7l2 2M16 7l-2 2" /></svg><p className="text-xs text-muted-foreground">Sunset</p></div>
      <p className="text-4xl font-bold tabular-nums text-foreground">{sunset}</p>
      <p role="status" className="mt-1 text-sm font-semibold text-foreground">{word}</p>
      <p className="text-xs text-muted-foreground">Set up camp by {pitchBy}</p>
    </div>
  );
});
SunsetTimeTile.displayName = "SunsetTimeTile";

export { SunsetTimeTile };
