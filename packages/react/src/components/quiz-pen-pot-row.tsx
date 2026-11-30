"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pens and spare sheets on every table, just ask. */
export interface QuizPenPotRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
  /** Pre-raised need for demos; null starts with nothing raised. */
  initialNeed?: string | null;
}

export const QuizPenPotRow = React.forwardRef<HTMLDivElement, QuizPenPotRowProps>(
  function QuizPenPotRow(
    {
      className,
      note = "the pot holds pens, pencils and a sharpener; spare sheets live under the little flag",
      initialNeed = "A pen's died",
      ...props
    },
    ref
  ) {
    const [need, setNeed] = React.useState<string | null>(initialNeed);
    const options = ["A pen's died", "More sheets please"];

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
          <p className="text-sm font-medium text-foreground">The pen pot</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            every table
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">No kit? No excuse: {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={need === o}
              onClick={() => setNeed(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                need === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {need === null
            ? "Return what you borrow; the pot's seen too many good pens wander off."
            : need === "A pen's died"
              ? "Grab another from the pot. The dead ones go in the tin by the till."
              : "Raise the flag and more sheets appear like magic."}
        </p>
      </div>
    );
  }
);

export default QuizPenPotRow;
