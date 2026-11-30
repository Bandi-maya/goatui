"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, cardShell, focusRing, pillButton, useControllable } from "../lib/jobs-utils";

export interface ScoreCriterion {
  id: string;
  label: string;
}

export interface CandidateScorecardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "onSubmit"> {
  candidate: string;
  role?: string;
  criteria: readonly ScoreCriterion[];
  /** Score from 1 to 5 per criterion id. */
  scores?: Record<string, number>;
  defaultScores?: Record<string, number>;
  onScoresChange?: (scores: Record<string, number>) => void;
  onSubmit?: (scores: Record<string, number>, average: number) => void;
}

/** An interview scorecard. Rate each criterion 1 to 5. Submit unlocks when all are rated. */
const CandidateScorecard = React.forwardRef<HTMLDivElement, CandidateScorecardProps>(({ candidate, role, criteria, scores, defaultScores = {}, onScoresChange, onSubmit, className, ...props }, ref) => {
  const [sc, setSc] = useControllable(scores, defaultScores, onScoresChange);
  const rated = criteria.filter((c) => sc[c.id]).length;
  const avg = rated ? criteria.reduce((a, c) => a + (sc[c.id] ?? 0), 0) / rated : 0;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <div className="flex items-center gap-3">
        <Initials name={candidate} />
        <div>
          <strong className="block text-sm">{candidate}</strong>
          {role ? <span className="text-xs text-muted-foreground">{role}</span> : null}
        </div>
        <span role="status" className="ml-auto text-sm tabular-nums">{rated ? avg.toFixed(1) : "-"} <span className="text-xs text-muted-foreground">avg</span></span>
      </div>
      <ul className="mt-3 space-y-2">
        {criteria.map((c) => (
          <li key={c.id}>
            <span id={`sc-${c.id}`} className="text-xs text-muted-foreground">{c.label}</span>
            <div role="radiogroup" aria-labelledby={`sc-${c.id}`} className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={sc[c.id] === n} aria-label={`${c.label}: ${n}`} onClick={() => setSc({ ...sc, [c.id]: n })} className={cn("grid min-h-11 flex-1 place-items-center rounded-lg border text-sm font-medium tabular-nums transition-[background-color,transform] active:scale-[0.94]", focusRing, sc[c.id] === n ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                  {n}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <button type="button" disabled={rated < criteria.length} onClick={() => onSubmit?.(sc, avg)} className={cn(pillButton, "mt-3 w-full bg-foreground text-background disabled:opacity-40")}>Submit scorecard</button>
    </div>
  );
});
CandidateScorecard.displayName = "CandidateScorecard";

export { CandidateScorecard };
