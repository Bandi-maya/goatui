"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pick a captain; only the captain hands in the sheet. */
export interface QuizCaptainRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
  candidates?: string[];
  /** Pre-picked captain for demos; null starts unpicked. */
  initialCaptain?: string | null;
}

export const QuizCaptainRow = React.forwardRef<HTMLDivElement, QuizCaptainRowProps>(
  function QuizCaptainRow(
    {
      className,
      note = "one voice for the team, one pair of hands on the sheet",
      candidates = ["Nisha", "Barry", "June"],
      initialCaptain = "Nisha",
      ...props
    },
    ref
  ) {
    const [captain, setCaptain] = React.useState<string | null>(initialCaptain);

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
          <p className="text-sm font-medium text-foreground">Team captain</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            pick one
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Every team needs a captain: {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {candidates.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={captain === c}
              onClick={() => setCaptain(c)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                captain === c ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {captain === null
            ? "The captain settles arguments and carries the sheet. Choose wisely."
            : captain + " has the armband. The sheet is theirs alone to surrender."}
        </p>
      </div>
    );
  }
);

export default QuizCaptainRow;
