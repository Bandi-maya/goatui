"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuizResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Quiz name. */
  quiz: string;
  /** Score from 0 to 100. */
  score: number;
  /** Pass mark from 0 to 100. */
  passMark?: number;
  /** Attempt number, from 1. */
  attempt?: number;
  /** Shows a Retry quiz button when given. */
  onRetry?: () => void;
}

/** A quiz result row. The score as text, Passed or Not passed in words with a tick or cross, a score bar with a tick at the pass mark, the attempt number and a Retry quiz button. */
const QuizResultRow = React.forwardRef<HTMLDivElement, QuizResultRowProps>(({ quiz, score, passMark = 70, attempt = 1, onRetry, className, ...props }, ref) => {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const passed = s >= passMark;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{quiz}</p>
          <p className="text-xs text-muted-foreground">Attempt {attempt}, pass mark {passMark}%</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold tabular-nums text-foreground">{s}%</p>
          <p className={cn("inline-flex items-center gap-1 text-xs font-semibold", passed ? "text-foreground" : "text-muted-foreground")}>
            <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={passed ? "M4 10.5l4 4 8-9" : "M5 5l10 10M15 5L5 15"} /></svg>{passed ? "Passed" : "Not passed"}
          </p>
        </div>
      </div>
      <div aria-hidden className="relative mt-2 h-2.5 rounded-sm border-2 border-foreground">
        <span className={cn("absolute inset-y-0 left-0 transition-[width] duration-200 ease-out motion-reduce:transition-none", passed ? "bg-foreground" : "bg-muted-foreground")} style={{ width: `${s}%` }} />
        <span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${passMark}%` }} />
      </div>
      {onRetry && <button type="button" onClick={onRetry} className="mt-3 inline-flex min-h-9 items-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Retry quiz</button>}
    </div>
  );
});
QuizResultRow.displayName = "QuizResultRow";

export { QuizResultRow };
