"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The next night, with a remind-me toggle. */
export interface MicNextNightRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  theme?: string;
  note?: string;
}

export const MicNextNightRow = React.forwardRef<HTMLDivElement, MicNextNightRowProps>(
  function MicNextNightRow(
    {
      className,
      when = "Thursday 5 December",
      theme = "a winter warmer, all welcome",
      note = "doors at seven, first act at half past",
      ...props
    },
    ref
  ) {
    const [remind, setRemind] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Next night</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {when}: {theme}, {note}.
        </p>
        <button
          type="button"
          aria-pressed={remind}
          onClick={() => setRemind((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            remind ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {remind ? "Reminder on" : "Remind me the day before"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remind
            ? "Sorted. One nudge on Wednesday teatime, nothing more."
            : "The list fills fast, so names down early."}
        </p>
      </div>
    );
  }
);

export default MicNextNightRow;
