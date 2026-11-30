"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone, clamp } from "../lib/gallery-utils";
import { addDays, fmtDate, fmtMinutes, startOfWeek } from "../lib/cal-utils";

export interface TimedEvent {
  id: string;
  date: string;
  /** Minutes from midnight. */
  start: number;
  end: number;
  title: string;
  tone?: GoatTone;
}

export interface WeekTimeGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Any date in the week to show. */
  date: string;
  events: TimedEvent[];
  weekStart?: 0 | 1;
  /** First and last hour drawn. */
  startHour?: number;
  endHour?: number;
  /** Row height per hour in px. */
  hourHeight?: number;
  /** Current moment: draws the now line on its day. Not read from the clock. */
  now?: { date: string; minutes: number };
  onEventClick?: (event: TimedEvent) => void;
  locale?: string;
  use24h?: boolean;
}

function lanes(list: TimedEvent[]) {
  const sorted = [...list].sort((a, b) => a.start - b.start || b.end - a.end);
  const out = new Map<string, { lane: number; count: number }>();
  let cluster: TimedEvent[] = [];
  let clusterEnd = -1;
  const flush = () => {
    const ends: number[] = [];
    const placed = cluster.map((e) => {
      let l = ends.findIndex((x) => x <= e.start);
      if (l < 0) { l = ends.length; ends.push(e.end); } else ends[l] = e.end;
      return { id: e.id, lane: l };
    });
    placed.forEach((p) => out.set(p.id, { lane: p.lane, count: ends.length }));
    cluster = [];
  };
  for (const e of sorted) {
    if (cluster.length && e.start >= clusterEnd) flush();
    cluster.push(e);
    clusterEnd = Math.max(cluster.length === 1 ? 0 : clusterEnd, e.end);
  }
  if (cluster.length) flush();
  return out;
}

/** Seven day columns on an hour grid. Overlapping events share the column width, and a now line marks the current time. */
const WeekTimeGrid = React.forwardRef<HTMLDivElement, WeekTimeGridProps>(
  ({ date, events, weekStart = 0, startHour = 7, endHour = 19, hourHeight = 40, now, onEventClick, locale = "en-US", use24h = false, className, ...props }, ref) => {
    const first = startOfWeek(date, weekStart);
    const days = Array.from({ length: 7 }, (_, i) => addDays(first, i));
    const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);
    const total = (endHour - startHour) * hourHeight;
    const y = (min: number) => clamp(((min - startHour * 60) / 60) * hourHeight, 0, total);
    return (
      <div ref={ref} className={cn("overflow-x-auto rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
        <div className="min-w-[36rem]">
          <div className="grid border-b border-border" style={{ gridTemplateColumns: "3.5rem repeat(7, minmax(0, 1fr))" }}>
            <div />
            {days.map((d) => (
              <div key={d} className={cn("py-2 text-center text-xs", now?.date === d ? "font-semibold text-primary" : "text-muted-foreground")}>
                {fmtDate(d, { weekday: "short", day: "numeric" }, locale)}
              </div>
            ))}
          </div>
          <div className="grid" style={{ gridTemplateColumns: "3.5rem repeat(7, minmax(0, 1fr))" }}>
            <div className="relative" style={{ height: total }}>
              {hours.map((h) => <span key={h} className="absolute right-2 -translate-y-1/2 text-[10px] text-muted-foreground" style={{ top: (h - startHour) * hourHeight, display: h === startHour ? "none" : undefined }}>{fmtMinutes(h * 60, use24h)}</span>)}
            </div>
            {days.map((d) => {
              const list = events.filter((e) => e.date === d);
              const lay = lanes(list);
              return (
                <div key={d} role="group" aria-label={fmtDate(d, { weekday: "long", month: "long", day: "numeric" }, locale)} className="relative border-l border-border" style={{ height: total, backgroundImage: "linear-gradient(to bottom, hsl(var(--goat-border)) 1px, transparent 1px)", backgroundSize: `100% ${hourHeight}px` }}>
                  {list.map((e) => {
                    const l = lay.get(e.id) ?? { lane: 0, count: 1 };
                    const top = y(e.start);
                    const h = Math.max(18, y(e.end) - top);
                    return (
                      <button key={e.id} type="button" onClick={() => onEventClick?.(e)} aria-label={`${e.title}, ${fmtMinutes(e.start, use24h)} to ${fmtMinutes(e.end, use24h)}`}
                        className="absolute overflow-hidden rounded border-l-2 px-1 py-0.5 text-left text-[11px] leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        style={{ top, height: h - 1, left: `calc(${(l.lane / l.count) * 100}% + 1px)`, width: `calc(${100 / l.count}% - 2px)`, background: tone(e.tone ?? "primary", 0.14), borderColor: tone(e.tone ?? "primary") }}>
                        <span className="block truncate font-medium">{e.title}</span>
                        {h > 34 ? <span className="block truncate text-muted-foreground">{fmtMinutes(e.start, use24h)}</span> : null}
                      </button>
                    );
                  })}
                  {now?.date === d && now.minutes >= startHour * 60 && now.minutes <= endHour * 60 ? (
                    <div data-now role="presentation" className="pointer-events-none absolute inset-x-0 z-10 h-px bg-destructive" style={{ top: y(now.minutes) }}>
                      <span className="absolute -left-1 -top-[3px] size-[7px] rounded-full bg-destructive" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);
WeekTimeGrid.displayName = "WeekTimeGrid";
export { WeekTimeGrid };
