"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScoreResultCardProps extends React.HTMLAttributes<HTMLDivElement> {
  correct: number;
  total: number;
  /** Seconds taken. */
  seconds?: number;
  /** Pass mark as a share from 0 to 1. */
  passAt?: number;
  onRetry?: () => void;
  onReview?: () => void;
}

/** Quiz result. A big score, a pass or try-again line, time taken, and review and retry buttons when handlers are given. */
const ScoreResultCard = React.forwardRef<HTMLDivElement, ScoreResultCardProps>(({ correct, total, seconds, passAt = 0.7, onRetry, onReview, className, ...props }, ref) => {
  const share = total ? correct / total : 0;
  const pass = share >= passAt;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-5 text-center", className)} {...props}>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{pass ? "Passed" : "Not yet"}</p>
      <p className="mt-1 text-5xl font-semibold tabular-nums text-foreground">{Math.round(share * 100)}%</p>
      <p className="mt-1 text-sm tabular-nums text-muted-foreground">{correct} of {total} correct{seconds != null ? ` · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : ""}</p>
      <div role="progressbar" aria-label="Score" aria-valuemin={0} aria-valuemax={total} aria-valuenow={correct} className="relative mx-auto mt-4 h-2 max-w-xs rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${share * 100}%` }} /><span aria-hidden className="absolute -top-1 h-4 w-0.5 bg-foreground" style={{ left: `${passAt * 100}%` }} /></div>
      <p className="mt-1 text-[11px] text-muted-foreground">Pass mark {Math.round(passAt * 100)}%</p>
      {(onRetry || onReview) && <div className="mt-4 flex justify-center gap-2">{onReview && <button type="button" onClick={onReview} className="h-10 rounded-md border border-border px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Review answers</button>}{onRetry && <button type="button" onClick={onRetry} className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Try again</button>}</div>}
    </div>
  );
});
ScoreResultCard.displayName = "ScoreResultCard";

export { ScoreResultCard };
