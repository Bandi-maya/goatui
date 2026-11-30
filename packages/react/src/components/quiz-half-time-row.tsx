"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The interval: scores read backwards, stretch, refill. */
export interface QuizHalfTimeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  note?: string;
}

export const QuizHalfTimeRow = React.forwardRef<HTMLDivElement, QuizHalfTimeRowProps>(
  function QuizHalfTimeRow(
    {
      className,
      when = "after round three",
      note = "scores are read from the bottom up, so the leaders sweat last",
      ...props
    },
    ref
  ) {
    const [back, setBack] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Half time</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A ten-minute breather {when}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={back}
          onClick={() => setBack((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            back ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {back ? "Back in our seats" : "We'll be back in ten"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {back
            ? "Good. Round four starts on the bell, late tables lose a point."
            : "Time for a stretch, a refill and a rethink of round two."}
        </p>
      </div>
    );
  }
);

export default QuizHalfTimeRow;
