"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GoldenHourTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Window start text, for example 7:58 pm. */
  from: string;
  /** Window end text, for example 8:42 pm. */
  to: string;
  /** Minutes until the window opens. Negative while it is open. Supplied by the parent. */
  minutesUntil: number;
  /** Minutes left in the window while it is open. */
  minutesLeft?: number;
}

/** A golden hour window tile. The window in large type, a state in words (Opens in 2 h 10 min, Open now, 20 min left, Window has passed) and a frame: plain before, success while open, warning under 15 minutes left, destructive after. */
const GoldenHourTile = React.forwardRef<HTMLDivElement, GoldenHourTileProps>(({ from, to, minutesUntil, minutesLeft = 0, className, ...props }, ref) => {
  const open = minutesUntil <= 0 && minutesLeft > 0, gone = minutesUntil <= 0 && minutesLeft <= 0, low = open && minutesLeft < 15;
  const word = gone ? "Window has passed" : open ? `Open now, ${minutesLeft} min left` : minutesUntil >= 60 ? `Opens in ${Math.floor(minutesUntil / 60)} h ${minutesUntil % 60} min` : `Opens in ${minutesUntil} min`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", gone ? "border-destructive" : low ? "border-warning" : open ? "border-success" : "border-border", className)} {...props}>
      <div className="flex items-center gap-2"><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="10" r="3.5" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.5 4.5l1.400 1.400M14.100 14.100l1.400 1.400M4.500 15.500l1.400-1.400M14.100 5.900l1.400-1.400" /></svg><p className="text-xs text-muted-foreground">Golden hour</p></div>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{from} to {to}</p>
      <p role="status" className="mt-1 text-sm font-semibold text-foreground">{word}</p>
    </div>
  );
});
GoldenHourTile.displayName = "GoldenHourTile";

export { GoldenHourTile };
