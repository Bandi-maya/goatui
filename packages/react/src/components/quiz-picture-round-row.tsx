"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The picture round handout, on the table from seven. */
export interface QuizPictureRoundRowProps extends React.HTMLAttributes<HTMLDivElement> {
  theme?: string;
  note?: string;
}

export const QuizPictureRoundRow = React.forwardRef<HTMLDivElement, QuizPictureRoundRowProps>(
  function QuizPictureRoundRow(
    {
      className,
      theme = "famous dogs of film and telly",
      note = "ten faces, no peaking at your neighbour's, hand it back with round one",
      ...props
    },
    ref
  ) {
    const [peeked, setPeeked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Picture round</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            from seven
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          This week's sheet is {theme}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={peeked}
          onClick={() => setPeeked((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            peeked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {peeked ? "Sheet collected" : "We've got the sheet"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {peeked
            ? "Good luck. Number six is the one everyone argues about."
            : "Grab one per table from the bar when you come in."}
        </p>
      </div>
    );
  }
);

export default QuizPictureRoundRow;
