"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Play your joker, and which round is the bonus. */
export interface QuizJokerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  bonusRound?: string;
  note?: string;
}

export const QuizJokerRow = React.forwardRef<HTMLDivElement, QuizJokerRowProps>(
  function QuizJokerRow(
    {
      className,
      bonusRound = "round three, the music round",
      note = "a joker doubles one round's points, but you must play it before the round starts",
      ...props
    },
    ref
  ) {
    const [played, setPlayed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The joker</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            one per team
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note}. Tonight's bonus is {bonusRound}.
        </p>
        <button
          type="button"
          aria-pressed={played}
          onClick={() => setPlayed((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            played ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {played ? "Joker played on the bonus round" : "Play our joker"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {played
            ? "Bold. Double points on the bonus round - no pressure."
            : "Most teams save it for their best subject. The brave play it early."}
        </p>
      </div>
    );
  }
);

export default QuizJokerRow;
