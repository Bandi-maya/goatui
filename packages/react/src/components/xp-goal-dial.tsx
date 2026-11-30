"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface XpGoalDialProps extends React.HTMLAttributes<HTMLDivElement> {
  /** XP earned today. */
  earned: number;
  /** Daily XP goal. */
  goal: number;
  /** Minutes studied today, optional. */
  minutes?: number;
}

/** A daily goal tile. A dial of 20 tick marks that fill as the day goes, the numbers in the middle, and a sentence under it: how many XP are left, or Goal met with a tick. The state is the words and the tick, not the fill alone. */
const XpGoalDial = React.forwardRef<HTMLDivElement, XpGoalDialProps>(({ earned, goal, minutes, className, ...props }, ref) => {
  const done = earned >= goal, lit = Math.min(20, Math.floor((earned / Math.max(1, goal)) * 20));
  return (
    <div ref={ref} role="group" aria-label="Daily goal" className={cn("flex w-full max-w-xs items-center gap-4 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="relative h-28 w-28 shrink-0" role="progressbar" aria-label="Daily XP" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(earned, goal)}>
        <svg aria-hidden viewBox="0 0 100 100" className="h-full w-full">{Array.from({ length: 20 }, (_, i) => <line key={i} x1="50" y1="4" x2="50" y2="14" strokeWidth={i < lit ? 5 : 2.5} strokeLinecap="round" className={i < lit ? "stroke-foreground" : "stroke-muted-foreground/50"} transform={`rotate(${i * 18} 50 50)`} />)}</svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-semibold tabular-nums text-foreground">{earned}</span><span className="text-[10px] text-muted-foreground">of {goal} XP</span></div>
      </div>
      <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{done ? "Goal met" : `${goal - earned} XP to go`}{done && <svg aria-hidden viewBox="0 0 20 20" className="ml-1 inline h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</p>{minutes !== undefined && <p className="text-xs text-muted-foreground">{minutes} min studied today</p>}</div>
    </div>
  );
});
XpGoalDial.displayName = "XpGoalDial";

export { XpGoalDial };
