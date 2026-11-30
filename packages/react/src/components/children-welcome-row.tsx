"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Are the little ones invited, and until when. */
export interface ChildrenWelcomeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  cutoff?: string;
  creche?: string;
}

export const ChildrenWelcomeRow = React.forwardRef<HTMLDivElement, ChildrenWelcomeRowProps>(
  function ChildrenWelcomeRow(
    {
      className,
      cutoff = "six o'clock",
      creche = "the snug is set up with toys and a film from three",
      ...props
    },
    ref
  ) {
    const [answer, setAnswer] = React.useState<"yes" | "no" | null>(null);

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
          <p className="text-sm font-medium text-foreground">Little ones</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            until {cutoff}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Children are very welcome until {cutoff}, and {creche}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={answer === "yes"}
            onClick={() => setAnswer("yes")}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
              answer === "yes" ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
            )}
          >
            Bringing ours
          </button>
          <button
            type="button"
            aria-pressed={answer === "no"}
            onClick={() => setAnswer("no")}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
              answer === "no" ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
            )}
          >
            Just the grown-ups
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {answer === null
            ? "Highchairs and a kids' table at tea, no extra fuss."
            : answer === "yes"
              ? "Lovely. There's a kids' table at tea and the snug from three."
              : "Understood. The evening do is adults-only anyway, so no guilt either way."}
        </p>
      </div>
    );
  }
);

export default ChildrenWelcomeRow;
