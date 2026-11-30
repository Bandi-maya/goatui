"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinCycleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Program as written, for example Warm 40. */
  program: string;
  /** Stages in order, for example Fill, Wash, Rinse, Spin. */
  stages: string[];
  /** Index of the current stage. */
  stageIndex: number;
  /** Minutes left, from the machine. */
  minutesLeft: number;
  /** Total minutes of the program. */
  totalMinutes: number;
}

/** A running cycle row. The program, a bar for the part of the cycle gone, the stages as chips (done with a tick, current with a primary outline, to come dashed) and a line in words (Rinse, 12 min left of 38). Minutes and stage are props from the machine, nothing is controlled. */
const SpinCycleRow = React.forwardRef<HTMLDivElement, SpinCycleRowProps>(({ program, stages, stageIndex, minutesLeft, totalMinutes, className, ...props }, ref) => {
  const pct = totalMinutes > 0 ? Math.min(100, Math.max(0, Math.round(((totalMinutes - minutesLeft) / totalMinutes) * 100))) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{program}</p>
      <div role="meter" aria-label="Cycle gone" aria-valuemin={0} aria-valuemax={totalMinutes} aria-valuenow={Math.max(0, totalMinutes - minutesLeft)} className="mt-1 h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${pct}%` }} /></div>
      <ol className="mt-2 flex flex-wrap gap-2">{stages.map((s, i) => <li key={s} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs text-foreground", i === stageIndex ? "border-primary font-semibold" : i < stageIndex ? "border-border" : "border-dashed border-border text-muted-foreground")}>{i < stageIndex ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s}<span className="sr-only">{i < stageIndex ? ", done" : i === stageIndex ? ", current" : ", to come"}</span></li>)}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{minutesLeft <= 0 ? "Cycle finished" : `${stages[stageIndex] ?? "Starting"}, ${minutesLeft} min left of ${totalMinutes}`}</p>
    </div>
  );
});
SpinCycleRow.displayName = "SpinCycleRow";

export { SpinCycleRow };
