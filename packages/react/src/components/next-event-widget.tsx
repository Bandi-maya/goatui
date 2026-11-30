"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NextEventWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  /** Start and end text, for example 10:30 to 11:00. */
  time: string;
  place?: string;
  /** Minutes until it starts. Negative means it started. */
  minutesUntil: number;
  /** Events after this one today. */
  moreToday?: number;
}

/** A next event widget. Time until it starts in words (In 25 min, Now, Started 5 min ago), the event title, time and place, and a count of what else is on today. A solid bar on the left edge marks it, and the words carry the urgency. */
const NextEventWidget = React.forwardRef<HTMLDivElement, NextEventWidgetProps>(({ title, time, place, minutesUntil, moreToday, className, ...props }, ref) => {
  const when = minutesUntil > 0 ? `In ${minutesUntil >= 60 ? `${Math.floor(minutesUntil / 60)} h${minutesUntil % 60 ? ` ${minutesUntil % 60} min` : ""}` : `${minutesUntil} min`}` : minutesUntil === 0 ? "Now" : `Started ${-minutesUntil} min ago`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs overflow-hidden rounded-md border border-border bg-card", className)} {...props}>
      <span aria-hidden className="w-1.5 shrink-0 bg-foreground" />
      <div className="min-w-0 flex-1 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Next event</p>
        <p className="text-lg font-semibold text-foreground">{when}</p>
        <p className="break-words text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{time}{place ? `, ${place}` : ""}</p>
        {moreToday !== undefined && <p className="mt-1 text-xs text-muted-foreground">{moreToday === 0 ? "Nothing else today." : `${moreToday} more today.`}</p>}
      </div>
    </div>
  );
});
NextEventWidget.displayName = "NextEventWidget";

export { NextEventWidget };
