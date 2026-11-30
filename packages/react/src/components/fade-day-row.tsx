"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeBlock {
  id: string;
  /** Start as hours on the 24 hour clock, for example 9.5 for 09:30. */
  start: number;
  /** End as hours on the 24 hour clock. */
  end: number;
  /** Label as written, for example Skin fade. */
  label: string;
  /** Booking or break. */
  kind: "booking" | "break";
}

export interface FadeDayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Blocks of the day. */
  blocks: FadeBlock[];
  /** First hour of the day shown. */
  dayStart?: number;
  /** Last hour of the day shown. */
  dayEnd?: number;
}

const hm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const dur = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim() || "0 min";

/** A day timeline row. A bar from the first to the last hour with each booking as a solid block and each break as a dashed block at its place, the blocks listed with times and labels, and a line with the count and the booked time (3 bookings, 2 h 30 min booked). Times are props from the shop's diary. */
const FadeDayRow = React.forwardRef<HTMLDivElement, FadeDayRowProps>(({ blocks, dayStart = 9, dayEnd = 18, className, ...props }, ref) => {
  const span = Math.max(1, dayEnd - dayStart);
  const bookings = blocks.filter((b) => b.kind === "booking");
  const mins = bookings.reduce((a, b) => a + Math.round((b.end - b.start) * 60), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-5 w-full rounded-md border-2 border-foreground bg-card">{blocks.map((b) => <span key={b.id} className={cn("absolute top-0 h-full rounded-md border-2", b.kind === "booking" ? "border-foreground bg-foreground" : "border-dashed border-foreground bg-card")} style={{ left: `${Math.max(0, ((b.start - dayStart) / span) * 100)}%`, width: `${Math.max(1, ((b.end - b.start) / span) * 100)}%` }} />)}</div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>{hm(dayStart)}</span><span>{hm(dayEnd)}</span></div>
      <ul className="mt-1 flex flex-col gap-0.5 text-xs text-foreground">{blocks.map((b) => <li key={b.id}>{hm(b.start)} to {hm(b.end)}, {b.label}{b.kind === "break" ? " (break)" : ""}</li>)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(bookings.length, "booking")}, {dur(mins)} booked</p>
    </div>
  );
});
FadeDayRow.displayName = "FadeDayRow";

export { FadeDayRow };
