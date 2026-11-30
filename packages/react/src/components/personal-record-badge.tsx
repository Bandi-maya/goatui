"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PersonalRecordBadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Lift or movement, e.g. "Deadlift". */
  lift?: string;
  /** New record value, e.g. "180 kg". */
  value?: string;
  /** Previous best, e.g. "175 kg". */
  previousBest?: string;
  /** When it happened, e.g. "Today". */
  when?: string;
}

/** Personal record badge: a new PR with the previous best for comparison. */
export const PersonalRecordBadge = React.forwardRef<HTMLDivElement, PersonalRecordBadgeProps>(function PersonalRecordBadge(
  { className, lift, value, previousBest, when, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs items-center gap-3 rounded-xl border border-success/40 bg-success/5 p-3.5", className)} {...props}>
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success/15 text-base font-black text-success">
        PR
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {lift}
          {value && <span className="ml-1.5 tabular-nums text-success">{value}</span>}
        </p>
        <p className="text-xs text-muted-foreground">
          {previousBest && <span className="tabular-nums">was {previousBest}</span>}
          {previousBest && when && " · "}
          {when}
        </p>
      </div>
    </div>
  );
});
