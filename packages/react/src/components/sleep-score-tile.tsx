"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScoreFactor { id: string; label: string; /** 0 to 100. */ value: number }

export interface SleepScoreTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overall score, 0 to 100. */
  score: number;
  factors?: readonly ScoreFactor[];
  /** Last night's score for a change line. */
  previous?: number;
}

export const scoreBand = (n: number) => (n < 50 ? "Poor" : n < 70 ? "Fair" : n < 85 ? "Good" : "Great");

/** Last night's sleep score as a ring with the number and a band word, Poor, Fair, Good or Great. Factors sit beside it as labelled bars with numbers, and a change from the night before is written as plus or minus points. */
const SleepScoreTile = React.forwardRef<HTMLDivElement, SleepScoreTileProps>(({ score, factors = [], previous, className, ...props }, ref) => {
  const s = Math.min(100, Math.max(0, Math.round(score))), r = 42, c = 2 * Math.PI * r, diff = previous === undefined ? undefined : s - previous;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-4 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div role="img" aria-label={`Sleep score ${s} of 100, ${scoreBand(s)}`} className="relative h-28 w-28 shrink-0">
        <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90"><circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" className="stroke-border" /><circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" strokeLinecap="butt" strokeDasharray={`${(s / 100) * c} ${c}`} className="stroke-foreground transition-[stroke-dasharray] duration-300 ease-out motion-reduce:transition-none" /></svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-semibold tabular-nums text-foreground">{s}</span><span className="text-xs font-semibold text-foreground">{scoreBand(s)}</span></div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">Sleep score{diff !== undefined && <span className="ml-2 text-xs font-normal text-muted-foreground">{diff === 0 ? "Same as before" : `${diff > 0 ? "+" : ""}${diff} from before`}</span>}</p>
        <ul className="mt-2 flex flex-col gap-1.5">{factors.map((f) => <li key={f.id}><div className="flex justify-between text-xs text-foreground"><span>{f.label}</span><span className="tabular-nums">{f.value}</span></div><div role="progressbar" aria-label={f.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={f.value} className="mt-0.5 h-1.5 rounded-[3px] border border-border"><div style={{ width: `${Math.min(100, Math.max(0, f.value))}%` }} className="h-full rounded-[2px] bg-foreground" /></div></li>)}</ul>
      </div>
    </div>
  );
});
SleepScoreTile.displayName = "SleepScoreTile";

export { SleepScoreTile };
