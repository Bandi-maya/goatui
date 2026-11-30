"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MockExamRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  paper?: string;
  date?: string;
  durationMinutes?: number;
  conditions?: string;
  registered?: boolean;
  onRegister?: () => void;
}

/** Mock exam row: a timed practice sitting under exam conditions. */
export const MockExamRow = React.forwardRef<HTMLDivElement, MockExamRowProps>(function MockExamRow(
  {
    className,
    paper = "Physics full mock, 2025 pattern",
    date = "Sat, 6 Dec, 9 AM",
    durationMinutes = 180,
    conditions = "Timed, no notes, marked by Sunday",
    registered = false,
    onRegister,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{paper}</p>
        <p className="break-words text-xs text-muted-foreground">
          {date} · <span className="tabular-nums">{durationMinutes} min</span> · {conditions}
        </p>
      </div>
      <button
        type="button"
        onClick={onRegister}
        disabled={registered}
        aria-pressed={registered}
        className={cn(
          "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
          registered ? "cursor-default bg-success/10 text-success" : "bg-primary/10 text-primary hover:bg-primary/15",
          FOCUS_RING
        )}
      >
        {registered ? "Registered" : "Register"}
      </button>
    </div>
  );
});
