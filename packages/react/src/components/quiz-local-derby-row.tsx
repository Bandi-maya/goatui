"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The Red Lion lot come on the last Thursday. */
export interface QuizLocalDerbyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rivals?: string;
  when?: string;
  note?: string;
}

export const QuizLocalDerbyRow = React.forwardRef<HTMLDivElement, QuizLocalDerbyRowProps>(
  function QuizLocalDerbyRow(
    {
      className,
      rivals = "the Red Lion",
      when = "the last Thursday of the month",
      note = "the trophy is a stuffed fox and it has changed hands nine times",
      ...props
    },
    ref
  ) {
    const [in_, setIn] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The derby</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {rivals} bring their team on {when}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={in_}
          onClick={() => setIn((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            in_ ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {in_ ? "We're playing the derby" : "Count us in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {in_
            ? "Good. The fox stays here this time. It has seen things, that fox."
            : "Losers buy the winners' first round at the return leg."}
        </p>
      </div>
    );
  }
);

export default QuizLocalDerbyRow;
