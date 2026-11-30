"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecyclingScheduleRowProps {
  stream: string;
  /** Whole days until the next collection; 0 is today. */
  daysUntil: number;
  /** Date text, for example "Thu 4 Dec". */
  date: string;
  note?: string;
  reminder?: boolean;
  defaultReminder?: boolean;
  onReminderChange?: (on: boolean) => void;
  className?: string;
}

/** Bin collection. Timing is written ("Today", "Tomorrow", "In 3 days"), and a reminder switch is included. */
function RecyclingScheduleRow({ stream, daysUntil, date, note, reminder, defaultReminder = false, onReminderChange, className }: RecyclingScheduleRowProps) {
  const [inner, setInner] = React.useState(defaultReminder);
  const on = reminder ?? inner;
  const when = daysUntil <= 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `In ${daysUntil} days`;
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{stream}</p><p className="text-xs text-muted-foreground">{date}{note ? `, ${note}` : ""}</p></div>
      <p className={cn("text-sm font-medium", daysUntil <= 1 ? "text-warning" : "text-muted-foreground")}>{when}</p>
      <button type="button" role="switch" aria-checked={on} aria-label={`Remind me about ${stream}`} onClick={() => { const n = !on; if (reminder === undefined) setInner(n); onReminderChange?.(n); }} className={cn("relative h-11 w-14 shrink-0 rounded-full border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", on ? "bg-primary" : "bg-muted")}>
        <span aria-hidden className={cn("absolute top-1/2 h-7 w-7 -translate-y-1/2 rounded-full bg-background shadow transition-transform duration-200 ease-out motion-reduce:transition-none", on ? "translate-x-[1.5rem]" : "translate-x-1")} />
      </button>
    </div>
  );
}

export { RecyclingScheduleRow };
