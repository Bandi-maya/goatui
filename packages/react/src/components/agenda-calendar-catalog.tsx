"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { startOfDay, addDays } from "../lib/calendar-grid";
import type { CalendarEventTone } from "../lib/calendar-grid";

export interface AgendaEventCatalog {
  id: string | number;
  title: string;
  time: string;
  duration?: string;
  /** Accent tone for the event. */
  color?: CalendarEventTone;
}

export interface AgendaCalendarPropsCatalog extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: { date: Date; events: AgendaEventCatalog[] }[];
  title?: string;
}

const CARD_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]";
// Kowalski motion rules: fast ease-out, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const PANEL = { duration: 0.18, ease: EASE_OUT };

function defaultDays(): { date: Date; events: AgendaEventCatalog[] }[] {
  const base = startOfDay(new Date());
  return [
    {
      date: base,
      events: [
        { id: 1, title: "Design review", time: "10:00", duration: "45m", color: "primary" },
        { id: 2, title: "Ship build", time: "14:30", duration: "2h", color: "success" },
      ],
    },
    {
      date: addDays(base, 1),
      events: [{ id: 3, title: "Call with Acme", time: "09:15", duration: "30m", color: "warning" }],
    },
    {
      date: addDays(base, 2),
      events: [
        { id: 4, title: "Tokens audit", time: "11:00", duration: "1h", color: "primary" },
        { id: 5, title: "Release v1.4", time: "17:00", duration: "30m", color: "destructive" },
      ],
    },
  ];
}

/** Day-by-day agenda list with big typeset dates. */
const AgendaCalendarCatalog = React.forwardRef<HTMLDivElement, AgendaCalendarPropsCatalog>(
  ({ className, days = defaultDays(), title = "Agenda", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [offset, setOffset] = React.useState(0);
    const shown = days.map((d) => ({ ...d, date: addDays(d.date, offset) }));

    const rangeLabel = (() => {
      const m = (d: Date) => d.toLocaleDateString(undefined, { month: "long" });
      const first = shown[0].date;
      const last = shown[shown.length - 1].date;
      return first.getMonth() === last.getMonth()
        ? m(first)
        : `${first.toLocaleDateString(undefined, { month: "short" })} to ${last.toLocaleDateString(undefined, { month: "short" })}`;
    })();
    const navBtn =
      "flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5", CARD_SHADOW, className)}
        {...props}
      >
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:text-[10px]">{title}</p>
            <p className="mt-0.5 font-serif text-lg italic leading-none tracking-tight text-foreground sm:text-2xl">
              {rangeLabel}
            </p>
          </div>
          <div className="flex shrink-0 items-center divide-x divide-border overflow-hidden rounded-md border border-border">
            <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label="Previous days" className={navBtn}>
              <ChevronLeftIcon className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => setOffset((o) => o + 1)} aria-label="Next days" className={navBtn}>
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <motion.div
          key={offset}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={PANEL}
          className="mt-3"
        >
          {shown.map((day) => {
            const isToday = day.date.getTime() === today.getTime();
            return (
              <section
                key={day.date.toDateString()}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-t-2 border-foreground py-2.5 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-3.5"
              >
                <header>
                  <p
                    className={cn(
                      "font-serif text-3xl font-semibold leading-none tabular-nums tracking-tight sm:text-5xl",
                      isToday ? "text-primary" : "text-foreground"
                    )}
                  >
                    {day.date.getDate()}
                  </p>
                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:text-[10px]">
                    {isToday ? "Today" : day.date.toLocaleDateString(undefined, { weekday: "short" })}
                  </p>
                </header>
                {day.events.length === 0 ? (
                  <p className="font-serif text-sm italic text-muted-foreground">Nothing on.</p>
                ) : (
                  <ul className="min-w-0 divide-y divide-border">
                    {day.events.map((ev) => (
                      <li key={ev.id} className="py-1.5 first:pt-0 last:pb-0">
                        <p className="text-[10px] font-medium tabular-nums text-muted-foreground sm:text-xs">
                          {ev.time}
                          {ev.duration && <span> / {ev.duration}</span>}
                        </p>
                        <p className="font-serif text-[13px] font-semibold leading-snug text-foreground sm:text-base">
                          {ev.title}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
          <div className="border-t-2 border-foreground" />
        </motion.div>
      </div>
    );
  }
);
AgendaCalendarCatalog.displayName = "AgendaCalendarCatalog";

export { AgendaCalendarCatalog };
