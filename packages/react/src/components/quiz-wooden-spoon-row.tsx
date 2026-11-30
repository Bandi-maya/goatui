"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Last place keeps the wooden spoon till next week. */
export interface QuizWoodenSpoonRowProps extends React.HTMLAttributes<HTMLDivElement> {
  holders?: string;
  note?: string;
}

export const QuizWoodenSpoonRow = React.forwardRef<HTMLDivElement, QuizWoodenSpoonRowProps>(
  function QuizWoodenSpoonRow(
    {
      className,
      holders = "the Quizzy Rascals",
      note = "it must be displayed on your table all night, and handed over with grace",
      ...props
    },
    ref
  ) {
    const [ours, setOurs] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The wooden spoon</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            with {holders}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Last place takes the spoon home: {note}.
        </p>
        <button
          type="button"
          aria-pressed={ours}
          onClick={() => setOurs((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            ours ? "bg-warning/10 text-warning" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {ours ? "It's on our table, sadly" : "We're holding it this week"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {ours
            ? "Wear it with pride. The spoon has graced finer teams than yours."
            : "The only trophy nobody wants and everybody remembers."}
        </p>
      </div>
    );
  }
);

export default QuizWoodenSpoonRow;
