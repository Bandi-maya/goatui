"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface GoalTrackerRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  current: number;
  target: number;
  currency?: string;
  /** Deadline or cadence note, e.g. "by Dec 2027". */
  note?: string;
}

/** Goal tracker row: progress bar toward a savings target with the gap spelled out. */
const GoalTrackerRow = React.forwardRef<HTMLElement, GoalTrackerRowProps>(
  ({ className, "aria-label": ariaLabel, title, current, target, currency = "$", note, ...props }, ref) => {
    const pct = Math.max(0, Math.min(100, (current / (target || 1)) * 100));
    const done = current >= target;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{title}</p>
            <p className="text-sm tabular-nums text-muted-foreground">
              <span className="font-semibold text-foreground">{currency}{current.toLocaleString()}</span>
              {" / "}{currency}{target.toLocaleString()}
            </p>
          </div>
          <div
            role="progressbar"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
            className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
          >
            <div className={cn("h-full rounded-full", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            {done ? (
              <>
                <IconCheck size={12} className="text-success" />
                <span className="font-medium text-success">Funded</span>
              </>
            ) : (
              <span className="tabular-nums">{pct.toFixed(0)}% · {currency}{(target - current).toLocaleString()} to go</span>
            )}
            {note && <span aria-hidden>·</span>}
            {note && <span>{note}</span>}
          </p>
        </div>
      </section>
    );
  }
);
GoalTrackerRow.displayName = "GoalTrackerRow";

export { GoalTrackerRow };
