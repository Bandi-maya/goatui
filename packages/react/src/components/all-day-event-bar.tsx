"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";
import { addDays, diffDays, startOfWeek } from "../lib/cal-utils";

export interface AllDayEvent {
  id: string;
  title: string;
  /** First and last day, inclusive. */
  start: string;
  end: string;
  tone?: GoatTone;
}
export interface AllDayEventBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Any date in the week. */
  date: string;
  events: AllDayEvent[];
  weekStart?: 0 | 1;
  onEventClick?: (event: AllDayEvent) => void;
}

/** Multi-day bars across a week. Overlapping events take their own row, and a bar cut by the week edge shows an arrow. */
const AllDayEventBar = React.forwardRef<HTMLDivElement, AllDayEventBarProps>(
  ({ date, events, weekStart = 0, onEventClick, className, ...props }, ref) => {
    const first = startOfWeek(date, weekStart);
    const last = addDays(first, 6);
    const rows: Array<{ ev: AllDayEvent; from: number; to: number }[]> = [];
    events
      .filter((e) => e.end >= first && e.start <= last)
      .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : diffDays(b.start, b.end) - diffDays(a.start, a.end)))
      .forEach((ev) => {
        const from = Math.max(0, diffDays(first, ev.start));
        const to = Math.min(6, diffDays(first, ev.end));
        const row = rows.find((r) => r.every((x) => x.to < from || x.from > to));
        if (row) row.push({ ev, from, to }); else rows.push([{ ev, from, to }]);
      });
    return (
      <div ref={ref} role="list" aria-label="All-day events" className={cn("relative grid gap-y-1 rounded-md border border-border bg-card p-1", className)} style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }} {...props}>
        {rows.length === 0 ? <p className="col-span-7 px-1 py-0.5 text-xs text-muted-foreground">No all-day events</p> : null}
        {rows.flatMap((r, ri) => r.map(({ ev, from, to }) => (
          <div key={ev.id} role="listitem" data-row={ri} style={{ gridColumn: `${from + 1} / ${to + 2}`, gridRow: ri + 1 }}>
            <button type="button" onClick={() => onEventClick?.(ev)} className="flex w-full items-center gap-1 truncate px-1.5 py-0.5 text-left text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ background: tone(ev.tone ?? "primary", 0.18), borderLeft: `3px solid ${tone(ev.tone ?? "primary")}`, borderRadius: 4 }}>
              {ev.start < first ? <span aria-hidden>‹</span> : null}
              <span className="truncate">{ev.title}</span>
              {ev.end > last ? <span aria-hidden className="ml-auto">›</span> : null}
            </button>
          </div>
        )))}
      </div>
    );
  }
);
AllDayEventBar.displayName = "AllDayEventBar";
export { AllDayEventBar };
