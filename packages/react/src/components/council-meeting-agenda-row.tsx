"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

/** The next public council meeting: what is on, and how to follow it. */
export interface CouncilMeetingAgendaRowProps extends React.HTMLAttributes<HTMLDivElement> {
  meeting?: string;
  date?: string;
  agendaCount?: number;
  headline?: string;
  webcast?: boolean;
}

export const CouncilMeetingAgendaRow = React.forwardRef<HTMLDivElement, CouncilMeetingAgendaRowProps>(
  function CouncilMeetingAgendaRow(
    {
      className,
      meeting = "Cabinet",
      date = "Tue 2 December, 7:00 PM",
      agendaCount = 9,
      headline = "Item 6: Elm Road safe streets scheme",
      webcast = true,
      ...props
    },
    ref
  ) {
    const [reminded, setReminded] = React.useState(false);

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
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CalendarIcon className="h-4 w-4 text-primary" aria-hidden />
            {meeting}
          </p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {agendaCount} items
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{date}</p>
        <p className="mt-2 rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">{headline}</p>
        <button
          type="button"
          onClick={() => setReminded(true)}
          disabled={reminded}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none"
        >
          {webcast ? "Remind me to watch the webcast" : "Remind me to attend"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reminded
            ? "Reminder set for an hour before the meeting starts."
            : "Public gallery is open to all; the webcast carries sound and slides."}
        </p>
      </div>
    );
  }
);

export default CouncilMeetingAgendaRow;
