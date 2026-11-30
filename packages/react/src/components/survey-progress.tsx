import * as React from "react";
import { cn } from "../lib/utils";

export interface SurveyProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The question being answered, starting at 1. */
  current: number;
  total: number;
}

/** Segmented progress for a survey. Answered segments fill, the current one is outlined, and the text says "Question 2 of 5". */
const SurveyProgress = React.forwardRef<HTMLDivElement, SurveyProgressProps>(({ current, total, className, ...props }, ref) => {
  const c = Math.min(Math.max(current, 1), Math.max(total, 1));
  return (
    <div ref={ref} role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={c} aria-valuetext={"Question " + c + " of " + total} className={cn("w-[30rem] max-w-full", className)} {...props}>
      <ul aria-hidden className="m-0 flex list-none gap-1 p-0">
        {Array.from({ length: total }, (_, i) => <li key={i} className={cn("h-1.5 min-w-0 flex-1 rounded-full transition-colors duration-200", i < c - 1 ? "bg-primary" : i === c - 1 ? "bg-primary/50" : "bg-muted")} />)}
      </ul>
      <p aria-hidden className="m-0 mt-1.5 text-xs tabular-nums text-muted-foreground">Question {c} of {total}</p>
    </div>
  );
});
SurveyProgress.displayName = "SurveyProgress";
export { SurveyProgress };
