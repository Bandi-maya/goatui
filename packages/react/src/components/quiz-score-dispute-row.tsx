"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Think you were robbed? Dispute it kindly at the break. */
export interface QuizScoreDisputeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  host?: string;
  note?: string;
}

export const QuizScoreDisputeRow = React.forwardRef<HTMLDivElement, QuizScoreDisputeRowProps>(
  function QuizScoreDisputeRow(
    {
      className,
      host = "Sheila",
      note = "bring it up at the break, bring your workings, and her decision is final",
      ...props
    },
    ref
  ) {
    const [dispute, setDispute] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Robbed?</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            break-time only
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          If a mark looks wrong, see {host}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={dispute}
          onClick={() => setDispute((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            dispute ? "bg-warning/10 text-warning" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {dispute ? "We'll see her at the break" : "We dispute a score"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {dispute
            ? "Fair enough. She keeps the answer book under the bar for exactly this."
            : "Points have been won and lost over a single comma. Politely, mind."}
        </p>
      </div>
    );
  }
);

export default QuizScoreDisputeRow;
