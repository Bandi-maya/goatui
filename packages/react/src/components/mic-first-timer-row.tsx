"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** First time on a stage? Say so and the crowd is gentle. */
export interface MicFirstTimerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const MicFirstTimerRow = React.forwardRef<HTMLDivElement, MicFirstTimerRowProps>(
  function MicFirstTimerRow(
    {
      className,
      note = "first-timers get the friendliest slot, second or third on, before the crowd gets loud",
      ...props
    },
    ref
  ) {
    const [first, setFirst] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Never played out before?</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            everyone starts somewhere
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Tell the host it's your first: {note}.
        </p>
        <button
          type="button"
          aria-pressed={first}
          onClick={() => setFirst((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            first ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {first ? "Marked as a first-timer" : "It's my first time"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {first
            ? "Lovely. The host gives you an extra-warm intro, and the rule is nobody talks through a first-timer."
            : "Nobody here was born on a stage. Half the list started on this one."}
        </p>
      </div>
    );
  }
);

export default MicFirstTimerRow;
