"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MistakeReviewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  prompt?: string;
  yourAnswer?: string;
  correctAnswer?: string;
  timesWrong?: number;
  onReview?: () => void;
}

/** Mistake review row: your wrong answer vs the correct one, with review action. */
export const MistakeReviewRow = React.forwardRef<HTMLDivElement, MistakeReviewRowProps>(function MistakeReviewRow(
  { className, prompt = "Translate: the cat", yourAnswer = "el gato es", correctAnswer = "el gato", timesWrong = 3, onReview, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-xs text-muted-foreground">{prompt}</p>
        <p className="mt-0.5 break-words text-sm">
          <span className="text-destructive line-through decoration-destructive/60">{yourAnswer}</span>
          <span aria-hidden className="mx-1.5 text-muted-foreground">&rarr;</span>
          <span className="font-medium text-success">{correctAnswer}</span>
        </p>
        <p className="mt-0.5 break-words text-[10px] tabular-nums text-muted-foreground">missed {timesWrong} times</p>
      </div>
      <button type="button" onClick={onReview} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20", FOCUS_RING)}>
        Review
      </button>
    </div>
  );
});
