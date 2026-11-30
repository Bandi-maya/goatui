"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hall opening time in minutes after midnight. */
  openMin: number;
  /** Hall closing time in minutes after midnight. */
  closeMin: number;
  /** Booking start in minutes after midnight. */
  startMin: number;
  /** Booking end in minutes after midnight. */
  endMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A booking hours row. A day strip for the hall hours as an outline with the booked hours as a block, and a line in words (Booked 18:00 to 22:30, 4 h 30 min, inside hall hours 08:00 to 23:00, or Booked 18:00 to 23:30, 5 h 30 min, 30 min past the 23:00 close). The frame turns to the warning token outside hall hours. Times are props from the desk, nothing is advised. */
const HallbookingWindowRow = React.forwardRef<HTMLDivElement, HallbookingWindowRowProps>(({ openMin, closeMin, startMin, endMin, className, ...props }, ref) => {
  const before = startMin < openMin;
  const after = endMin > closeMin;
  const lo = Math.min(openMin, startMin) - 30;
  const hi = Math.max(closeMin, endMin) + 30;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const book = `Booked ${clock(startMin)} to ${clock(endMin)}, ${dur(endMin - startMin)}`;
  const hours = `${clock(openMin)} to ${clock(closeMin)}`;
  const out = before || after;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-6 w-full"><span className="absolute inset-y-0 rounded-md border-2 border-dashed border-foreground" style={{ left: pc(openMin), right: `calc(100% - ${pc(closeMin)})` }} /><span className="absolute inset-y-1.5 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(startMin), right: `calc(100% - ${pc(endMin)})` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{before ? `${book}, ${dur(openMin - startMin)} before the ${clock(openMin)} open` : after ? `${book}, ${dur(endMin - closeMin)} past the ${clock(closeMin)} close` : `${book}, inside hall hours ${hours}`}</p>
    </div>
  );
});
HallbookingWindowRow.displayName = "HallbookingWindowRow";

export { HallbookingWindowRow };
