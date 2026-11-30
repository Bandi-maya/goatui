"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeetingRecapCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  /** Preformatted date, e.g. "Tue 3 Jun". */
  date?: string;
  /** Preformatted duration, e.g. "45 min". */
  duration?: string;
  attendeeCount?: number;
  decisions?: string[];
  actionItemCount?: number;
  onOpenNotes?: () => void;
}

/** Meeting recap summary card: decisions and action-item count after a meeting. */
export const MeetingRecapCard = React.forwardRef<HTMLDivElement, MeetingRecapCardProps>(function MeetingRecapCard(
  { className, title = "Weekly sync", date = "Tue 3 Jun", duration = "45 min", attendeeCount = 6, decisions = ["Ship the kanban migration this week"], actionItemCount = 3, onOpenNotes, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
        {date} · {duration} · {attendeeCount} people
      </p>
      {decisions.length > 0 && (
        <div className="mt-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Decisions</p>
          <ul className="mt-1 list-none space-y-1">
            {decisions.map((d) => (
              <li key={d} className="flex gap-2 text-xs text-foreground">
                <span aria-hidden="true" className="mt-1 size-1.5 shrink-0 rounded-full bg-success" />
                <span className="min-w-0 break-words">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs tabular-nums text-muted-foreground">{actionItemCount} action items</span>
        {onOpenNotes && (
          <button type="button" onClick={onOpenNotes} className="text-xs font-medium text-primary hover:underline">
            Open notes
          </button>
        )}
      </div>
    </div>
  );
});
