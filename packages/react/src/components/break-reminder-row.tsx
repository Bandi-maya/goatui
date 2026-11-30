"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BreakReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  cycle?: string;
  nextBreakIn?: string;
  breakIdea?: string;
  onSkip?: () => void;
}

/** Break reminder row: study-break cycle with the next break coming up. */
export const BreakReminderRow = React.forwardRef<HTMLDivElement, BreakReminderRowProps>(function BreakReminderRow(
  {
    className,
    cycle = "50 min study, 10 min break",
    nextBreakIn = "in 12 min",
    breakIdea = "Water, stretch, look out a window",
    onSkip,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          Break <span className="font-normal tabular-nums text-primary">{nextBreakIn}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">{cycle} · {breakIdea}</p>
      </div>
      <button
        type="button"
        onClick={onSkip}
        className={cn("shrink-0 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground", FOCUS_RING)}
      >
        Skip
      </button>
    </div>
  );
});
