"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** Coach keys in the final score straight after the whistle. */
export interface FullTimeScoreEntryRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmitScore"> {
  home?: string;
  away?: string;
  onSubmitScore?: (home: number, away: number) => void;
}

export const FullTimeScoreEntryRow = React.forwardRef<HTMLDivElement, FullTimeScoreEntryRowProps>(
  function FullTimeScoreEntryRow(
    { className, home = "U11 Foxes", away = "U11 Kestrels", onSubmitScore, ...props },
    ref
  ) {
    const [homeScore, setHomeScore] = React.useState(0);
    const [awayScore, setAwayScore] = React.useState(0);
    const [submitted, setSubmitted] = React.useState(false);

    const stepper = (
      label: string,
      value: number,
      set: (n: number) => void
    ) => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`${label} one fewer goal`}
            disabled={submitted || value === 0}
            onClick={() => set(Math.max(0, value - 1))}
            className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
          >
            <MinusIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
          <span className="min-w-8 text-center text-xl font-semibold tabular-nums text-foreground">
            {value}
          </span>
          <button
            type="button"
            aria-label={`${label} one more goal`}
            disabled={submitted}
            onClick={() => set(value + 1)}
            className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
          >
            <PlusIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </div>
    );

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Full-time score</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              submitted ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {submitted ? "Submitted" : "Awaiting score"}
          </span>
        </div>
        <div className="mt-3 flex items-start justify-around">
          {stepper(home, homeScore, setHomeScore)}
          <span className="pt-6 text-lg font-semibold text-muted-foreground">-</span>
          {stepper(away, awayScore, setAwayScore)}
        </div>
        {!submitted && (
          <button
            type="button"
            onClick={() => {
              setSubmitted(true);
              onSubmitScore?.(homeScore, awayScore);
            }}
            className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Submit result
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-center text-xs text-muted-foreground">
          {submitted
            ? `Result filed: ${home} ${homeScore} - ${awayScore} ${away}. Parents are notified.`
            : "The league table updates the moment you submit."}
        </p>
      </div>
    );
  }
);

export default FullTimeScoreEntryRow;
