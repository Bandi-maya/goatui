"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The last half hour is an open jam, anyone up. */
export interface MicOpenJamRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  note?: string;
}

export const MicOpenJamRow = React.forwardRef<HTMLDivElement, MicOpenJamRowProps>(
  function MicOpenJamRow(
    {
      className,
      when = "from half ten",
      note = "no list, no slots, just get up when a gap opens",
      ...props
    },
    ref
  ) {
    const [joined, setJoined] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Open jam</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The night ends loose: {when}, {note}.
        </p>
        <button
          type="button"
          aria-pressed={joined}
          onClick={() => setJoined((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            joined ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {joined ? "See you up there" : "Count me in for the jam"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {joined
            ? "Bring nothing but yourself. There is always a spare instrument doing the rounds."
            : "Three chords is plenty. Nobody counts mistakes after ten."}
        </p>
      </div>
    );
  }
);

export default MicOpenJamRow;
