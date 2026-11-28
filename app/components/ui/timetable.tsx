"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface ClassSlot {
  id: string | number;
  time: string;
  name: string;
  room: string;
  seats: number; // seats left before booking
}

export interface TimetableDay {
  label: string; // "Mon"
  slots: ClassSlot[];
}

export interface TimetableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: TimetableDay[];
  title?: string;
  onChange?: (bookedIds: Array<string | number>) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: TimetableDay[] = [
  {
    label: "Mon",
    slots: [
      { id: 1, time: "07:30", name: "Mobility", room: "Studio 1", seats: 4 },
      { id: 2, time: "12:15", name: "Strength", room: "Floor", seats: 1 },
      { id: 3, time: "18:00", name: "Yoga flow", room: "Studio 2", seats: 6 },
    ],
  },
  {
    label: "Tue",
    slots: [
      { id: 4, time: "08:00", name: "Rowing", room: "Studio 1", seats: 3 },
      { id: 5, time: "17:30", name: "Pilates", room: "Studio 2", seats: 0 },
    ],
  },
  {
    label: "Wed",
    slots: [
      { id: 6, time: "07:30", name: "Mobility", room: "Studio 1", seats: 5 },
      { id: 7, time: "19:00", name: "Boxing", room: "Floor", seats: 2 },
    ],
  },
];

const Timetable = React.forwardRef<HTMLDivElement, TimetableProps>(
  ({ className, days = DEFAULT_DAYS, title = "Classes", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [dayIdx, setDayIdx] = React.useState(0);
    const [booked, setBooked] = React.useState<Set<string | number>>(new Set());
    const day = days[dayIdx] ?? days[0];

    const toggle = (id: string | number) =>
      setBooked((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        onChange?.(Array.from(next));
        return next;
      });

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
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{booked.size} booked</p>
        </div>

        <div className="mt-2.5 grid overflow-hidden rounded-md border border-border" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0,1fr))` }} role="tablist" aria-label="Day">
          {days.map((d, i) => {
            const active = i === dayIdx;
            return (
              <button
                key={d.label}
                role="tab"
                aria-selected={active}
                onClick={() => setDayIdx(i)}
                className={clsx(
                  "px-2 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  i > 0 && "border-l border-border",
                  active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={dayIdx}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="mt-2 divide-y divide-dashed divide-border"
          >
            {day.slots.map((s) => {
              const on = booked.has(s.id);
              const full = s.seats === 0 && !on;
              const left = on ? s.seats - 1 : s.seats;
              return (
                <li key={s.id} className="flex items-center gap-2 py-2.5 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="block font-serif text-sm sm:text-lg leading-tight tabular-nums text-muted-foreground">{s.time}</span>
                    <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{s.name}</p>
                    <p className="whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {full ? "Full" : `${left} left`}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    disabled={full}
                    whileTap={reduceMotion || full ? undefined : { scale: 0.96 }}
                    onClick={() => toggle(s.id)}
                    aria-pressed={on}
                    aria-label={`${on ? "Cancel" : "Book"} ${s.name} at ${s.time}`}
                    className={clsx(
                      "shrink-0 rounded-md border px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                      "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                      on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    {on ? "Booked" : "Book"}
                  </motion.button>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    );
  }
);
Timetable.displayName = "Timetable";

export { Timetable };
export default Timetable;
