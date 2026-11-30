"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface AbsenceNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  member?: string;
  dates?: string;
  reason?: string;
  acknowledged?: boolean;
  onAcknowledge?: () => void;
}

/** Absence notice row: a member's absence dates and reason, with an acknowledge action for the leader. */
export const AbsenceNoticeRow = React.forwardRef<HTMLDivElement, AbsenceNoticeRowProps>(function AbsenceNoticeRow(
  { className, member = "Priya Mathew", dates = "Thu 4 Dec and Thu 11 Dec", reason = "Out of town for work", acknowledged = false, onAcknowledge, ...props }, ref
) {
  const [done, setDone] = React.useState(acknowledged);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{member}</p>
        <p className="break-words text-xs text-muted-foreground"><span className="tabular-nums">{dates}</span> · {reason}</p>
      </div>
      {done ? (
        <span className="shrink-0 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Acknowledged</span>
      ) : (
        <button type="button" onClick={() => { setDone(true); onAcknowledge?.(); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-primary bg-primary/10 text-primary", FOCUS_RING)}>Acknowledge</button>
      )}
    </div>
  );
});
