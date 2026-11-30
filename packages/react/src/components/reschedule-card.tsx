"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RescheduleCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  /** Preformatted current time, e.g. "Tue 3 Jun, 10:00". */
  currentTime?: string;
  /** Preformatted proposed time. */
  proposedTime?: string;
  /** Who proposed it. */
  proposer?: string;
  note?: string;
  onAccept?: () => void;
  onDecline?: () => void;
}

/** Reschedule suggestion card: current vs proposed time with accept/decline. */
export const RescheduleCard = React.forwardRef<HTMLDivElement, RescheduleCardProps>(function RescheduleCard(
  { className, title = "Design review", currentTime = "Tue 3 Jun, 10:00", proposedTime = "Tue 3 Jun, 14:00", proposer = "Priya Rao", note, onAccept, onDecline, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{proposer} suggested a new time</p>
      <div className="mt-3 flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2.5">
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] text-muted-foreground">Current</span>
          <span className="block truncate text-sm tabular-nums text-muted-foreground line-through">{currentTime}</span>
        </span>
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] text-muted-foreground">Proposed</span>
          <span className="block truncate text-sm font-medium tabular-nums text-foreground">{proposedTime}</span>
        </span>
      </div>
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onAccept} className={cn("rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90", FOCUS_RING)}>
          Accept
        </button>
        <button type="button" onClick={onDecline} className={cn("rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted", FOCUS_RING)}>
          Decline
        </button>
      </div>
    </div>
  );
});
