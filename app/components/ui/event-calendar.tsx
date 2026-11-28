"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Clock01Icon } from "@hugeicons/core-free-icons";

export interface CalendarEvent {
  id: string | number;
  title: string;
  date: Date;
  time?: string;
  color?: "blue" | "emerald" | "amber" | "rose";
}

export interface EventCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  events?: CalendarEvent[];
  onSelectDay?: (date: Date, events: CalendarEvent[]) => void;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Kowalski motion rules: fast ease-out, no bounce, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const PANEL = { duration: 0.18, ease: EASE_OUT };
const TAP = { scale: 0.96 };

// Monochrome ink: events read as typeset notes with a short rule, colour only marks the dot.
const COLOR_STYLES: Record<string, { chip: string; dot: string }> = {
  blue: { chip: "border-primary", dot: "bg-primary" },
  emerald: { chip: "border-emerald-600", dot: "bg-emerald-600" },
  amber: { chip: "border-amber-600", dot: "bg-amber-600" },
  rose: { chip: "border-rose-600", dot: "bg-rose-600" },
};

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}
function addMonths(year: number, month: number, delta: number) {
  const total = month + delta;
  return { year: year + Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}
function monthMatrix(year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const cells: { date: Date; inMonth: boolean }[] = [];
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: startOfDay(new Date(year, month - 1, prevDays - i)), inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: startOfDay(new Date(year, month, d)), inMonth: true });
  }
  let next = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ date: startOfDay(new Date(year, month + 1, next++)), inMonth: false });
  }
  return cells;
}

function defaultEvents(): CalendarEvent[] {
  const base = startOfDay(new Date());
  const at = (offset: number) => new Date(base.getTime() + offset * 86400000);
  return [
    { id: 1, title: "Design review", date: at(0), time: "10:00", color: "blue" },
    { id: 2, title: "Ship UI kit", date: at(0), time: "14:30", color: "emerald" },
    { id: 3, title: "Call Acme", date: at(1), time: "09:15", color: "amber" },
    { id: 4, title: "Token audit", date: at(3), time: "11:00", color: "blue" },
    { id: 5, title: "Release v1.4", date: at(3), time: "17:00", color: "rose" },
    { id: 6, title: "Retro", date: at(3), time: "18:30", color: "emerald" },
    { id: 7, title: "Harvest refs", date: at(6), time: "08:00", color: "amber" },
  ];
}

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
        className={clsx(
          "w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0 whitespace-nowrap font-serif text-xl sm:text-3xl leading-none tracking-tight text-foreground">
            {MONTHS[view.month]}
            <span className="mt-1 block font-sans text-[9px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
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
                <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => setView({ year: next.year, month: next.month })}
                aria-label="Next month"
                className="flex h-7 w-7 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Month grid */}
        <div className="grid grid-cols-7 gap-x-0.5 gap-y-1 sm:gap-1">
          {DAYS.map((d) => (
            <div
              key={d}
              className="pb-1.5 text-center text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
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
                className={clsx(
                  "flex min-h-[44px] sm:min-h-[76px] flex-col items-center sm:items-stretch gap-0.5 rounded-none border-t p-0.5 sm:p-1.5 sm:text-left outline-none transition-colors duration-100",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-foreground bg-muted/50"
                    : "border-border hover:bg-muted/40",
                  !inMonth && "opacity-40"
                )}
              >
                <span
                  className={clsx(
                    "flex h-[18px] sm:h-6 items-center justify-center font-serif text-[13px] sm:text-base leading-none",
                    isToday
                      ? "text-primary underline decoration-2 underline-offset-4"
                      : "text-foreground"
                  )}
                >
                  {date.getDate()}
                </span>
                {/* Event chips on desktop, dots on mobile */}
                <span className="hidden sm:flex flex-col gap-0.5">
                  {dayEvents.slice(0, 2).map((ev) => (
                    <span
                      key={ev.id}
                      className={clsx(
                        "break-words border-l-2 pl-1 text-[10px] font-medium leading-tight text-foreground lg:truncate",
                        COLOR_STYLES[ev.color ?? "blue"].chip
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
                      className={clsx("h-1 w-1 rounded-full", COLOR_STYLES[ev.color ?? "blue"].dot)}
                    />
                  ))}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected day panel */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.toDateString()}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={PANEL}
            className="mt-4 border-t-2 border-foreground pt-3"
          >
            <div className="mb-2 flex items-baseline justify-between gap-2 font-serif text-base sm:text-lg italic leading-tight text-foreground">
              <span className="min-w-0">{selected.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
            <button
              type="button"
              onClick={() => {
                setView({ year: today.getFullYear(), month: today.getMonth() });
                select(today);
              }}
              className="shrink-0 font-sans not-italic text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Today
            </button>
            </div>
            {selectedEvents.length === 0 ? (
              <p className="text-xs sm:text-sm text-muted-foreground">No events this day.</p>
            ) : (
              <ul className="divide-y divide-border border-t border-border">
                {selectedEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-center gap-2 py-2 text-xs sm:text-sm"
                  >
                    <span className={clsx("h-2 w-2 shrink-0 rounded-full", COLOR_STYLES[ev.color ?? "blue"].dot)} />
                    <span className="min-w-0 flex-1 font-semibold text-foreground">{ev.title}</span>
                    {ev.time && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-serif text-xs sm:text-sm italic text-muted-foreground tabular-nums">
                        <HugeiconsIcon icon={Clock01Icon} size={11} strokeWidth={2} />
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

export default EventCalendar;
