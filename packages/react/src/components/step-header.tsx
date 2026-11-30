import * as React from "react";
import { cn } from "../lib/utils";

export interface StepHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Step names in order. */
  steps: string[];
  /** Zero-based current step. */
  current: number;
  onBack?: () => void;
  backLabel?: string;
  /** Builds the "Step 2 of 4" text. */
  progressText?: (current: number, total: number) => string;
}

/** Header for multi-step flows: back button, current step name, "Step n of N" and a progress bar. */
const StepHeader = React.forwardRef<HTMLElement, StepHeaderProps>(
  ({ steps, current, onBack, backLabel = "Back", progressText = (c, t) => `Step ${c} of ${t}`, className, ...props }, ref) => {
    const cur = Math.min(steps.length - 1, Math.max(0, current));
    const pct = steps.length ? ((cur + 1) / steps.length) * 100 : 0;
    return (
      <header ref={ref} className={cn("grid gap-2 border-b border-border bg-card px-4 pb-3 pt-3 text-card-foreground", className)} {...props}>
        <div className="flex items-center gap-2">
          {onBack ? <button type="button" aria-label={backLabel} onClick={onBack} className="-ml-1 rounded-full px-2 py-1 text-lg leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">‹</button> : null}
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">{progressText(cur + 1, steps.length)}</p>
            <h2 className="truncate text-base font-semibold">{steps[cur]}</h2>
          </div>
        </div>
        <div role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={cur + 1} aria-valuetext={progressText(cur + 1, steps.length)} className="h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
      </header>
    );
  }
);
StepHeader.displayName = "StepHeader";
export { StepHeader };
