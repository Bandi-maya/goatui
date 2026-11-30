"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon } from "../lib/icons";
import {
  MONTHS, WEEKDAYS_SHORT, startOfDay, addDays, addMonths, monthMatrix,
  EVENT_TONE_CHIP, EVENT_TONE_DOT,
} from "../lib/calendar-grid";
import type { CalendarEventTone } from "../lib/calendar-grid";

export interface CalendarEvent {
  id: string | number;
  title: string;
  date: Date;
  time?: string;
  /** Accent tone for the chip rule and dot. */
  color?: CalendarEventTone;
}

export interface EventCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  events?: CalendarEvent[];
  onSelectDay?: (date: Date, events: CalendarEvent[]) => void;
}

const CARD_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]";
// Kowalski motion rules: fast ease-out, no bounce, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const PANEL = { duration: 0.18, ease: EASE_OUT };
const TAP = { scale: 0.96 };

function defaultEvents(): CalendarEvent[] {
  const base = startOfDay(new Date());
  const at = (offset: number) => addDays(base, offset);
  return [
    { id: 1, title: "Design review", date: at(0), time: "10:00", color: "primary" },
    { id: 2, title: "Ship UI kit", date: at(0), time: "14:30", color: "success" },
    { id: 3, title: "Call Acme", date: at(1), time: "09:15", color: "warning" },
    { id: 4, title: "Token audit", date: at(3), time: "11:00", color: "primary" },
    { id: 5, title: "Release v1.4", date: at(3), time: "17:00", color: "destructive" },
    { id: 6, title: "Retro", date: at(3), time: "18:30", color: "success" },
    { id: 7, title: "Harvest refs", date: at(6), time: "08:00", color: "warning" },
  ];
}

/** Month grid with event chips and a selected-day panel. */
const EventCalendar = React.forwardRef<HTMLDivElement, EventCalendarProps>(
  ({ className, events = defaultEvents(), onSelectDay, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [view, setView] = React.useState({ year: today.getFullYear(), month: today.getMonth() });
    const [selected, setSelected] = React.useState<Date>(today);

    const byDay = React.useMemo(() => {
      const map = new Map<number, CalendarEvent[]>();
      events.forEach((ev) => {
        const key = startOfDay(ev.date).getTime();
        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(ev);
      });
      return map;
    }, [events]);

    const select = (date: Date) => {
      setSelected(date);
      onSelectDay?.(date, byDay.get(date.getTime()) ?? []);
    };

    const prev = addMonths(view.year, view.month, -1);
    const next = addMonths(view.year, view.month, 1);
    const selectedEvents = byDay.get(selected.getTime()) ?? [];

    return (
      <div
        ref={ref}
        className={cn("w-full rounded-md border border-border bg-card p-3 sm:p-5", CARD_SHADOW, className)}
        {...props}
      >
        <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0 whitespace-nowrap font-serif text-xl leading-none tracking-tight text-foreground sm:text-3xl">
            {MONTHS[view.month]}
            <span className="mt-1 block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
              {view.year}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex overflow-hidden rounded-md border border-border">
              <button
                type="button"
                onClick={() => setView({ year: prev.year, month: prev.month })}
                aria-label="Previous month"
                className="flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeftIcon className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView({ year: next.year, month: next.month })}
                aria-label="Next month"
                className="flex h-7 w-7 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-x-0.5 gap-y-1 sm:gap-1" role="grid" aria-label={`${MONTHS[view.month]} ${view.year}`}>
          {WEEKDAYS_SHORT.map((d) => (
            <div
              key={d}
              className="pb-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-[10px]"
            >
              {d}
            </div>
          ))}
          {monthMatrix(view.year, view.month).map(({ date, inMonth }, i) => {
            const dayEvents = byDay.get(date.getTime()) ?? [];
            const isToday = date.getTime() === today.getTime();
            const isSelected = date.getTime() === selected.getTime();
            return (
              <motion.button
                key={i}
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => select(date)}
                aria-pressed={isSelected}
                aria-label={date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                className={cn(
                  "flex min-h-[44px] flex-col items-center gap-0.5 rounded-none border-t p-0.5 outline-none transition-colors duration-100 sm:min-h-[76px] sm:items-stretch sm:p-1.5 sm:text-left",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-foreground bg-muted/50"
                    : "border-border hover:bg-muted/40",
                  !inMonth && "opacity-40"
                )}
              >
                <span
                  className={cn(
                    "flex h-[18px] items-center justify-center font-serif text-[13px] leading-none sm:h-6 sm:text-base",
                    isToday
                      ? "text-primary underline decoration-2 underline-offset-4"
                      : "text-foreground"
                  )}
                >
                  {date.getDate()}
                </span>
                <span className="hidden flex-col gap-0.5 sm:flex">
                  {dayEvents.slice(0, 2).map((ev) => (
                    <span
                      key={ev.id}
                      className={cn(
                        "break-words border-l-2 pl-1 text-[10px] font-medium leading-tight text-foreground lg:truncate",
                        EVENT_TONE_CHIP[ev.color ?? "primary"]
                      )}
                    >
                      {ev.title}
                    </span>
                  ))}
                  {dayEvents.length > 2 && (
                    <span className="pl-1.5 font-serif text-[10px] italic text-muted-foreground">
                      +{dayEvents.length - 2} more
                    </span>
                  )}
                </span>
                <span className="mt-0.5 flex h-1 items-center justify-center gap-0.5 sm:hidden">
                  {dayEvents.slice(0, 3).map((ev) => (
                    <span
                      key={ev.id}
                      className={cn("h-1 w-1 rounded-full", EVENT_TONE_DOT[ev.color ?? "primary"])}
                    />
                  ))}
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.toDateString()}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={PANEL}
            className="mt-4 border-t-2 border-foreground pt-3"
          >
            <div className="mb-2 flex items-baseline justify-between gap-2 font-serif text-base italic leading-tight text-foreground sm:text-lg">
              <span aria-live="polite" className="min-w-0">{selected.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
              <button
                type="button"
                onClick={() => {
                  setView({ year: today.getFullYear(), month: today.getMonth() });
                  select(today);
                }}
                className="shrink-0 font-sans not-italic text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring sm:text-xs"
              >
                Today
              </button>
            </div>
            {selectedEvents.length === 0 ? (
              <p className="text-xs text-muted-foreground sm:text-sm">No events this day.</p>
            ) : (
              <ul className="divide-y divide-border border-t border-border">
                {selectedEvents.map((ev) => (
                  <li key={ev.id} className="flex items-center gap-2 py-2 text-xs sm:text-sm">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", EVENT_TONE_DOT[ev.color ?? "primary"])} />
                    <span className="min-w-0 flex-1 font-semibold text-foreground">{ev.title}</span>
                    {ev.time && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-serif text-xs italic tabular-nums text-muted-foreground sm:text-sm">
                        <ClockIcon className="h-3 w-3" />
                        {ev.time}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
EventCalendar.displayName = "EventCalendar";

export { EventCalendar };
