"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The speed round: sixty seconds, no conferring. */
export interface QuizSpeedRoundRowProps extends React.HTMLAttributes<HTMLDivElement> {
  seconds?: number;
  note?: string;
}

export const QuizSpeedRoundRow = React.forwardRef<HTMLDivElement, QuizSpeedRoundRowProps>(
  function QuizSpeedRoundRow(
    {
      className,
      seconds = 60,
      note = "ten questions, everyone writes, no conferring, pencils down on the bell",
      ...props
    },
    ref
  ) {
    const [ready, setReady] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Speed round</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {seconds} seconds
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The table goes quiet for the speed round: {note}.
        </p>
        <button
          type="button"
          aria-pressed={ready}
          onClick={() => setReady((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            ready ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {ready ? "Pencils poised" : "We're ready"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {ready
            ? "Deep breath. First instinct is usually the right one."
            : "It's the round where quiet teams shine."}
        </p>
      </div>
    );
  }
);

export default QuizSpeedRoundRow;
