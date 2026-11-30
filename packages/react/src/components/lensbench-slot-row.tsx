"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jobs booked into the bench slot. */
  jobs: LensbenchJob[];
  /** Length of the slot in minutes. */
  slotMin: number;
}

export interface LensbenchJob {
  id: string;
  /** Job as written, for example Arm screw. */
  name: string;
  /** Minutes the job takes. */
  minutes: number;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bench slot row. One segment per job sized by its minutes with a mark at the end of the slot, and the result in words (3 jobs, 25 min of 30 min, 5 min spare, or slot full, or 8 min over). The frame turns to the warning token when over. Minutes are props from the stall, nothing is rescheduled. */
const LensbenchSlotRow = React.forwardRef<HTMLDivElement, LensbenchSlotRowProps>(({ jobs, slotMin, className, ...props }, ref) => {
  const total = jobs.reduce((s, j) => s + j.minutes, 0);
  const top = Math.max(total, slotMin, 1);
  const d = slotMin - total;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Bench slot" aria-valuemin={0} aria-valuemax={top} aria-valuenow={total} className="relative flex h-3 w-full gap-0.5 rounded-md border-2 border-foreground bg-card p-0.5">
        {jobs.map((j) => <span key={j.id} title={j.name} className="h-full rounded-md bg-foreground" style={{ width: `${(j.minutes / top) * 100}%` }} />)}
        <span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(slotMin / top) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${plural(jobs.length, "job")}, ${total} min of ${slotMin} min, ${d > 0 ? `${d} min spare` : d === 0 ? "slot full" : `${-d} min over`}`}</p>
    </div>
  );
});
LensbenchSlotRow.displayName = "LensbenchSlotRow";

export { LensbenchSlotRow };
