"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TastingCardScoringRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  wine?: string;
  score?: number;
  onScoreChange?: (score: number) => void;
}

/** Tasting card scoring row: a wine with five score buttons for the guest's own rating out of 5. */
export const TastingCardScoringRow = React.forwardRef<HTMLDivElement, TastingCardScoringRowProps>(function TastingCardScoringRow(
  { className, wine = "Estate Syrah 2021", score = 0, onScoreChange, ...props }, ref
) {
  const [s, setS] = React.useState(score);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{wine}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{s === 0 ? "Not scored" : `Scored ${s} out of 5`}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1" role="group" aria-label={`Score for ${wine}`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-pressed={s === n} aria-label={`${n} out of 5`} onClick={() => { setS(n); onScoreChange?.(n); }} className={cn("h-7 w-7 rounded-md border text-xs font-medium tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none", s === n ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground", FOCUS_RING)}>{n}</button>
        ))}
      </div>
    </div>
  );
});
