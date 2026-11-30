"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Coach B is the quiet one. Keep it that way. */
export interface QuietCarriageRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  coachLabel?: string;
  rulesLabel?: string;
  onChange?: (on: boolean) => void;
}

export const QuietCarriageRow = React.forwardRef<HTMLDivElement, QuietCarriageRowProps>(
  function QuietCarriageRow(
    {
      className,
      coachLabel = "Coach B",
      rulesLabel = "calls to the vestibule, headphones on, chats kept low",
      onChange,
      ...props
    },
    ref
  ) {
    const [remind, setRemind] = React.useState(true);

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
          <p className="text-sm font-medium text-foreground">Quiet carriage, {coachLabel}</p>
          <button
            type="button"
            role="switch"
            aria-checked={remind}
            aria-label="Quiet carriage reminders"
            onClick={() => {
              setRemind(!remind);
              onChange?.(!remind);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              remind ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                remind && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{rulesLabel}.</p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remind
            ? "Reminders on. A nudge before your stop if it gets loud."
            : "Reminders off. The rules still apply."}
        </p>
      </div>
    );
  }
);

export default QuietCarriageRow;
