"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoomAvailabilityStripProps extends React.HTMLAttributes<HTMLDivElement> {
  room: string;
  capacity?: number;
  /** Busy blocks as [start, end] in hours on a 24 hour clock, for example [9.5, 11]. */
  busy: readonly (readonly [number, number])[];
  /** First and last hour shown. */
  from?: number;
  to?: number;
  /** Current time in hours, for example 13.25. */
  now?: number;
}

const fmt = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/** A meeting room's day as a strip from morning to evening. Busy blocks are solid, free time is open, a line marks now, and a sentence says Free now until a time or Busy until a time. */
const RoomAvailabilityStrip = React.forwardRef<HTMLDivElement, RoomAvailabilityStripProps>(({ room, capacity, busy, from = 8, to = 18, now, className, ...props }, ref) => {
  const span = to - from, pos = (h: number) => `${Math.max(0, Math.min(100, ((h - from) / span) * 100))}%`;
  const sorted = [...busy].sort((a, b) => a[0] - b[0]);
  let line = "";
  if (now !== undefined) {
    const cur = sorted.find((b) => now >= b[0] && now < b[1]);
    if (cur) line = `Busy until ${fmt(cur[1])}.`;
    else { const nx = sorted.find((b) => b[0] > now); line = nx ? `Free now until ${fmt(nx[0])}.` : "Free for the rest of the day."; }
  }
  const ticks = Array.from({ length: Math.floor(span / 2) + 1 }, (_, i) => from + i * 2);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{room}</p>{capacity !== undefined && <p className="text-xs text-muted-foreground">Seats {capacity}</p>}</div>
      <div role="img" aria-label={`${room} busy ${sorted.map((b) => `${fmt(b[0])} to ${fmt(b[1])}`).join(", ") || "never"}`} className="relative mt-3 h-6 rounded-md border-2 border-foreground">
        {sorted.map((b, i) => <span key={i} aria-hidden className="absolute inset-y-0 bg-foreground" style={{ left: pos(b[0]), width: `calc(${pos(b[1])} - ${pos(b[0])})` }} />)}
        {now !== undefined && now >= from && now <= to && <span aria-hidden className="absolute -inset-y-1.5 w-0.5 rounded-sm bg-foreground ring-2 ring-card" style={{ left: pos(now) }} />}
      </div>
      <div aria-hidden className="relative mt-1 h-4 text-xs tabular-nums text-muted-foreground">{ticks.map((t) => <span key={t} className="absolute -translate-x-1/2" style={{ left: pos(t) }}>{t}</span>)}</div>
      {line && <p className="mt-1 text-sm font-semibold text-foreground" aria-live="polite">{line}</p>}
    </div>
  );
});
RoomAvailabilityStrip.displayName = "RoomAvailabilityStrip";

export { RoomAvailabilityStrip };
