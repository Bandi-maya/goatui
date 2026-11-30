"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Window start in minutes after midnight. */
  fromMin: number;
  /** Window end in minutes after midnight. */
  toMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** An arrival window row. A day line with the window as a block and a mark for the clock, and a line in words (Window 14:00 to 15:00, opens in 40 min, or Window 14:00 to 15:00, 40 min left, or Window 14:00 to 15:00, closed 10 min ago). The frame turns to the warning token once closed. The clock is a prop from the desk, nothing is advised. */
const DoorcallSlotRow = React.forwardRef<HTMLDivElement, DoorcallSlotRowProps>(({ fromMin, toMin, nowMin, className, ...props }, ref) => {
  const closed = nowMin > toMin;
  const lo = Math.min(fromMin, nowMin) - 30;
  const hi = Math.max(toMin, nowMin) + 30;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const win = `Window ${clock(fromMin)} to ${clock(toMin)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[closed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(fromMin), right: `calc(100% - ${pc(toMin)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(nowMin) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{closed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{nowMin < fromMin ? `${win}, opens in ${fromMin - nowMin} min` : closed ? `${win}, closed ${nowMin - toMin} min ago` : `${win}, ${toMin - nowMin} min left`}</p>
    </div>
  );
});
DoorcallSlotRow.displayName = "DoorcallSlotRow";

export { DoorcallSlotRow };
