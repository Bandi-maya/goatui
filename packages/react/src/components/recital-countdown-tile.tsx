"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecitalCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Event name. */
  event: string;
  /** Date and time text. */
  when: string;
  /** Whole days left. Supplied by the parent. */
  daysLeft: number;
  /** Pieces performance ready. */
  ready: number;
  /** Pieces on the programme. */
  pieces: number;
}

/** A recital countdown tile. A big day count, a stage in words (Final week under 8 days, Today on the day), a segment per piece (solid when performance ready), and a line that counts pieces ready. The parent supplies the days. */
const RecitalCountdownTile = React.forwardRef<HTMLDivElement, RecitalCountdownTileProps>(({ event, when, daysLeft, ready, pieces, className, ...props }, ref) => {
  const d = Math.max(0, Math.round(daysLeft));
  const tag = d === 0 ? "Today" : d < 8 ? "Final week" : null;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", d < 8 ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{event}</p><p className="text-xs text-muted-foreground">{when}</p></div>
        {tag && <span className="whitespace-nowrap rounded-md border-2 border-foreground bg-foreground px-2 py-0.5 text-xs font-semibold text-background">{tag}</span>}
      </div>
      <p role="timer" aria-label={`${d} days to go`} className="mt-3 flex items-baseline gap-2"><span className="text-5xl font-semibold tabular-nums leading-none text-foreground">{d}</span><span className="text-sm font-semibold text-foreground">{d === 1 ? "day to go" : "days to go"}</span></p>
      <ol className="mt-3 flex gap-1" aria-label="Pieces">{Array.from({ length: pieces }, (_, i) => <li key={i} aria-label={i < ready ? "Performance ready" : "Not ready yet"} className={cn("h-3 flex-1 rounded-sm border-2 border-foreground", i < ready ? "bg-foreground" : "border-dashed")} />)}</ol>
      <p role="status" className="mt-1 text-xs font-semibold tabular-nums text-foreground">{ready} of {pieces} pieces performance ready</p>
    </div>
  );
});
RecitalCountdownTile.displayName = "RecitalCountdownTile";

export { RecitalCountdownTile };
