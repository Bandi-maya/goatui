"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayNap {
  id: string;
  /** Start as hours on the 24 hour clock, for example 12.5 for 12:30. */
  start: number;
  /** End as hours on the 24 hour clock. */
  end: number;
}

export interface PlayNapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Naps of the day. */
  naps: PlayNap[];
  /** First hour of the day shown. */
  dayStart?: number;
  /** Last hour of the day shown. */
  dayEnd?: number;
}

const hm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;

const dur = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim() || "0 min";

/** A nap log row. A day bar from the first to the last hour with each nap drawn as a solid block at its place, the naps listed with start, end and length (12:30 to 13:45, 1 h 15 min), and a line with the count and the total asleep. Times are props, nothing is advised about sleep. */
const PlayNapRow = React.forwardRef<HTMLDivElement, PlayNapRowProps>(({ naps, dayStart = 7, dayEnd = 18, className, ...props }, ref) => {
  const span = Math.max(1, dayEnd - dayStart);
  const mins = naps.map((n) => Math.round((n.end - n.start) * 60));
  const total = mins.reduce((a, b) => a + b, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card">{naps.map((n) => <span key={n.id} className="absolute top-0 h-full rounded-md bg-foreground" style={{ left: `${Math.max(0, ((n.start - dayStart) / span) * 100)}%`, width: `${Math.max(1, ((n.end - n.start) / span) * 100)}%` }} />)}</div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>{hm(dayStart)}</span><span>{hm(dayEnd)}</span></div>
      <ul className="mt-1 flex flex-col gap-0.5 text-xs text-foreground">{naps.map((n, i) => <li key={n.id}>{hm(n.start)} to {hm(n.end)}, {dur(mins[i])}</li>)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{naps.length === 0 ? "No naps logged" : `${naps.length} ${naps.length === 1 ? "nap" : "naps"}, ${dur(total)} asleep`}</p>
    </div>
  );
});
PlayNapRow.displayName = "PlayNapRow";

export { PlayNapRow };
