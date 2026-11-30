import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/gallery-utils";

export interface SurveyProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Questions answered or reached. */
  current: number;
  total: number;
  /** Shows "Question 3 of 10" above the bar. */
  showText?: boolean;
  label?: string;
}

/** Thin bar for survey progress. Exposed as a progressbar with the question count as its text. */
const SurveyProgressBar = React.forwardRef<HTMLDivElement, SurveyProgressBarProps>(
  ({ current, total, showText = false, label = "Survey progress", className, ...props }, ref) => {
    const c = clamp(current, 0, Math.max(total, 1));
    const pct = total > 0 ? (c / total) * 100 : 0;
    const text = `Question ${c} of ${total}`;
    return (
      <div ref={ref} className={cn("grid gap-1", className)} {...props}>
        {showText ? <p className="text-xs text-muted-foreground">{text}</p> : null}
        <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={c} aria-valuetext={text} className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div data-fill className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  }
);
SurveyProgressBar.displayName = "SurveyProgressBar";
export { SurveyProgressBar };
