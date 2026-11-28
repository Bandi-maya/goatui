"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface AgendaEvent {
  id: string | number;
  title: string;
  time: string;
  duration?: string;
  color?: "blue" | "emerald" | "amber" | "rose";
}

export interface AgendaCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: { date: Date; events: AgendaEvent[] }[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const PANEL = { duration: 0.18, ease: EASE_OUT };

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}
function addDays(date: Date, n: number) {
  return new Date(date.getTime() + n * 86400000);
}
function defaultDays(): { date: Date; events: AgendaEvent[] }[] {
  const base = startOfDay(new Date());
  return [
    {
      date: base,
      events: [
        { id: 1, title: "Design review", time: "10:00", duration: "45m", color: "blue" },
        { id: 2, title: "Ship build", time: "14:30", duration: "2h", color: "emerald" },
      ],
    },
    {
      date: addDays(base, 1),
      events: [{ id: 3, title: "Call with Acme", time: "09:15", duration: "30m", color: "amber" }],
    },
    {
      date: addDays(base, 2),
      events: [
        { id: 4, title: "Tokens audit", time: "11:00", duration: "1h", color: "blue" },
        { id: 5, title: "Release v1.4", time: "17:00", duration: "30m", color: "rose" },
      ],
    },
  ];
}

const AgendaCalendar = React.forwardRef<HTMLDivElement, AgendaCalendarProps>(
  ({ className, days = defaultDays(), title = "Agenda", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [offset, setOffset] = React.useState(0); // shifts the whole window by days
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
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
            <p className="mt-0.5 font-serif text-lg sm:text-2xl italic leading-none tracking-tight text-foreground">
              {rangeLabel}
            </p>
          </div>
          <div className="flex shrink-0 items-center divide-x divide-border overflow-hidden rounded-md border border-border">
            <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label="Previous days" className={navBtn}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
            </button>
            <button type="button" onClick={() => setOffset((o) => o + 1)} aria-label="Next days" className={navBtn}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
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
                    className={clsx(
                      "font-serif text-3xl sm:text-5xl font-semibold leading-none tabular-nums tracking-tight",
                      isToday ? "text-primary" : "text-foreground"
                    )}
                  >
                    {day.date.getDate()}
                  </p>
                  <p className="mt-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {isToday ? "Today" : day.date.toLocaleDateString(undefined, { weekday: "short" })}
                  </p>
                </header>
                {day.events.length === 0 ? (
                  <p className="font-serif text-sm italic text-muted-foreground">Nothing on.</p>
                ) : (
                  <ul className="min-w-0 divide-y divide-border">
                    {day.events.map((ev) => (
                      <li key={ev.id} className="py-1.5 first:pt-0 last:pb-0">
                        <p className="text-[10px] sm:text-xs font-medium tabular-nums text-muted-foreground">
                          {ev.time}
                          {ev.duration && <span> / {ev.duration}</span>}
                        </p>
                        <p className="font-serif text-[13px] sm:text-base font-semibold leading-snug text-foreground">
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
AgendaCalendar.displayName = "AgendaCalendar";

export default AgendaCalendar;
