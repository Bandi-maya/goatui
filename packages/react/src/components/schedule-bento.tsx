"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoArrowRightIcon } from "./bento-shared";

export interface ScheduleEvent {
  /** Day label split as "Tue 10" -> chip + number, or "Today". */
  day: string;
  time: string;
  title: string;
  tag: string;
}

export interface ScheduleBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  monthLabel?: string;
  /** Calendar cells: null pads the grid. Default: November 2026 (starts Sunday, 30 days). */
  days?: (number | null)[];
  /** Event label by day-of-month; renders a dot and a title tooltip. */
  eventDays?: Record<number, string>;
  /** Day-of-month highlighted as today. */
  today?: number;
  weekdayLabels?: string[];
  events?: ScheduleEvent[];
}

const DEFAULT_DAYS: (number | null)[] = (() => {
  const cells: (number | null)[] = [];
  for (let d = 1; d <= 30; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
})();

/** Schedule bento: mini month calendar with event dots plus an upcoming-events tile. */
const ScheduleBento = React.forwardRef<HTMLElement, ScheduleBentoProps>(
  (
    {
      monthLabel = "November 2026",
      days = DEFAULT_DAYS,
      eventDays = { 3: "Design review", 10: "Release 3.2", 17: "Community call", 28: "Sprint retro" },
      today = 28,
      weekdayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
      events = [
        { day: "Today", time: "15:00", title: "Design review", tag: "Design" },
        { day: "Tue 10", time: "11:00", title: "Release 3.2 cut", tag: "Release" },
        { day: "Tue 17", time: "17:30", title: "Community call", tag: "Community" },
      ],
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="Schedule" {...props}>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.2fr_1fr]">
        <div className={cn(BENTO_TILE, "p-3.5")}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">{monthLabel}</span>
            <span className="shrink-0 text-[10px] text-muted-foreground">{Object.keys(eventDays).length} events</span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-y-1 text-center">
            {weekdayLabels.map((d) => (
              <span key={d} className="text-[9px] font-medium uppercase tracking-wide text-muted-foreground">{d}</span>
            ))}
            {days.map((d, i) =>
              d === null ? (
                <span key={`x${i}`} />
              ) : (
                <span
                  key={d}
                  title={eventDays[d]}
                  className={cn(
                    "mx-auto flex h-6 w-6 flex-col items-center justify-center rounded-full text-[10px] tabular-nums",
                    d === today ? "bg-primary font-bold text-primary-foreground" : eventDays[d] ? "font-semibold text-foreground hover:bg-muted" : "text-muted-foreground"
                  )}
                >
                  {d}
                  {eventDays[d] && d !== today && <span className="h-0.5 w-0.5 rounded-full bg-primary" />}
                </span>
              )
            )}
          </div>
        </div>
        <div className={cn(BENTO_TILE, "flex min-h-0 flex-col p-3.5")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Upcoming</span>
          <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5">
            {events.map((e) => (
              <div key={e.title} className="flex items-center gap-2.5 rounded-md border border-border bg-muted/40 px-2.5 py-2">
                <span className="flex shrink-0 flex-col items-center rounded-md bg-primary/10 px-1.5 py-1">
                  <span className="text-[8px] font-bold uppercase text-primary">{e.day.split(" ")[0]}</span>
                  <span className="text-[11px] font-bold tabular-nums text-primary">{e.day.split(" ")[1] ?? ""}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold text-foreground">{e.title}</span>
                  <span className="block text-[9px] tabular-nums text-muted-foreground">
                    {e.time} · {e.tag}
                  </span>
                </span>
                <BentoArrowRightIcon size={12} className="shrink-0 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
);
ScheduleBento.displayName = "ScheduleBento";

export { ScheduleBento };
