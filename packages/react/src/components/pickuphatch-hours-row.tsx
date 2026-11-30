"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Opening time in minutes after midnight. */
  openMin: number;
  /** Closing time in minutes after midnight. */
  closeMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A counter hours row. A day line with the open hours as a block and a mark for the clock, and a line in words (Open 09:00 to 17:30, 2 h 10 min left, or Open 09:00 to 17:30, opens in 40 min, or Open 09:00 to 17:30, closed 15 min ago). The frame turns to the warning token once closed. The clock is a prop from the hatch, nothing is advised. */
const PickuphatchHoursRow = React.forwardRef<HTMLDivElement, PickuphatchHoursRowProps>(({ openMin, closeMin, nowMin, className, ...props }, ref) => {
  const closed = nowMin > closeMin;
  const lo = Math.min(openMin, nowMin) - 30;
  const hi = Math.max(closeMin, nowMin) + 30;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const win = `Open ${clock(openMin)} to ${clock(closeMin)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[closed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(openMin), right: `calc(100% - ${pc(closeMin)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(nowMin) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{closed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{nowMin < openMin ? `${win}, opens in ${dur(openMin - nowMin)}` : closed ? `${win}, closed ${dur(nowMin - closeMin)} ago` : `${win}, ${dur(closeMin - nowMin)} left`}</p>
    </div>
  );
});
PickuphatchHoursRow.displayName = "PickuphatchHoursRow";

export { PickuphatchHoursRow };
