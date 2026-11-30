"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreMusicRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Length of each track in minutes. */
  tracks: number[];
  /** Length of the class in minutes. */
  classMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A class playlist row. One segment per track sized by its length, with a mark at the end of the class, and the result in words (4 tracks, 52 min, class 60 min, 8 min short, or 3 min over, or matches). The frame turns to the warning token when short. Lengths are props from the teacher, nothing is advised. */
const BarreMusicRow = React.forwardRef<HTMLDivElement, BarreMusicRowProps>(({ tracks, classMin, className, ...props }, ref) => {
  const total = tracks.reduce((s, t) => s + t, 0);
  const top = Math.max(total, classMin, 1);
  const d = classMin - total;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d > 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Playlist length" aria-valuemin={0} aria-valuemax={top} aria-valuenow={total} className="relative flex h-3 w-full gap-0.5 rounded-md border-2 border-foreground bg-card p-0.5">
        {tracks.map((t, i) => <span key={i} className="h-full rounded-md bg-foreground" style={{ width: `${(t / top) * 100}%` }} />)}
        <span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(classMin / top) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${plural(tracks.length, "track")}, ${total} min, class ${classMin} min, ${d > 0 ? `${d} min short` : d < 0 ? `${-d} min over` : "matches"}`}</p>
    </div>
  );
});
BarreMusicRow.displayName = "BarreMusicRow";

export { BarreMusicRow };
