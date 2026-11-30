"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Sensory-friendly quiet swim. */
export interface QuietSwimSessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  changes?: string[];
  whoNote?: string;
}

export const QuietSwimSessionRow = React.forwardRef<HTMLDivElement, QuietSwimSessionRowProps>(
  function QuietSwimSessionRow(
    {
      className,
      when = "Sundays, 8 - 9 AM",
      changes = ["Music and hand-dryers off", "Flume and wave machine rest", "Numbers kept low"],
      whoNote = "For anyone who swims better in the quiet: sensory needs, dementia, or simply a calm hour.",
      ...props
    },
    ref
  ) {
    const [reminded, setReminded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Quiet swim</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {changes.map((change) => (
            <li key={change} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {change}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setReminded(true)}
          disabled={reminded}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none"
        >
            Remind me on Saturday
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reminded ? "Reminder set for Saturday evening." : whoNote}
        </p>
      </div>
    );
  }
);

export default QuietSwimSessionRow;
