"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NoShowPolicyNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  headline?: string;
  graceMinutes?: number;
  feePct?: number;
  note?: string;
}

/** No-show policy note row: the shop's late and no-show rule in one readable note. */
export const NoShowPolicyNoteRow = React.forwardRef<HTMLDivElement, NoShowPolicyNoteRowProps>(function NoShowPolicyNoteRow(
  { className, headline = "No-show policy", graceMinutes = 10, feePct = 50, note = "Booked clients who arrive later lose their chair to the next walk-in.", ...props }, ref
) {
  return (
    <div ref={ref} role="note" className={cn("w-full rounded-lg border border-border bg-muted p-3", className)} {...props}>
      <p className="text-sm font-medium text-foreground">{headline}</p>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">
        <span className="font-medium tabular-nums text-foreground">{graceMinutes} min</span> grace, then <span className="font-medium tabular-nums text-destructive">{feePct}%</span> of the service fee. {note}
      </p>
    </div>
  );
});
