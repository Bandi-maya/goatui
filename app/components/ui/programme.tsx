"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon } from "@hugeicons/core-free-icons";

export interface ProgrammeSession {
  id: string | number;
  time: string; // "09:30"
  title: string;
  speaker?: string;
  room?: string;
}

export interface ProgrammeDay {
  label: string; // "Fri"
  date: string; // "Dec 4"
  sessions: ProgrammeSession[];
}

export interface ProgrammeProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: ProgrammeDay[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: ProgrammeDay[] = [
  {
    label: "Fri",
    date: "Dec 4",
    sessions: [
      { id: 1, time: "09:30", title: "Opening note", speaker: "Maya B.", room: "Hall A" },
      { id: 2, time: "10:15", title: "Type on screens", speaker: "Ivo Lang", room: "Hall A" },
      { id: 3, time: "11:30", title: "Tidy tables", speaker: "Dana Ray", room: "Room 2" },
      { id: 4, time: "14:00", title: "Hand-set dates", speaker: "Sol Park", room: "Hall A" },
    ],
  },
  {
    label: "Sat",
    date: "Dec 5",
    sessions: [
      { id: 5, time: "10:00", title: "Motion, quietly", speaker: "Tess Orr", room: "Hall A" },
      { id: 6, time: "11:15", title: "Dark mode, honestly", speaker: "Kai Moss", room: "Room 2" },
      { id: 7, time: "13:30", title: "Closing panel", room: "Hall A" },
    ],
  },
];

const Programme = React.forwardRef<HTMLDivElement, ProgrammeProps>(
  ({ className, days = DEFAULT_DAYS, title = "Programme", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [dayIdx, setDayIdx] = React.useState(0);
    const [saved, setSaved] = React.useState<Set<string | number>>(new Set([2]));
    const day = days[dayIdx] ?? days[0];

    const toggle = (id: string | number) =>
      setSaved((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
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
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {saved.size} saved
          </p>
        </div>

        <div className="mt-2.5 grid gap-0 overflow-hidden rounded-md border border-border" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0,1fr))` }} role="tablist" aria-label="Day">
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
                {d.label} <span className="font-serif normal-case tracking-normal italic">{d.date}</span>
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
            {day.sessions.map((s) => {
              const on = saved.has(s.id);
              return (
                <li key={s.id} className="flex items-start gap-2 py-2.5 sm:gap-3">
                  <div className="min-w-0 flex-1 sm:flex sm:items-start sm:gap-3">
                  <span className="block shrink-0 font-serif text-sm sm:w-11 sm:text-lg leading-tight tabular-nums text-muted-foreground sm:text-foreground">
                    {s.time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-semibold leading-snug text-foreground">{s.title}</p>
                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {[s.speaker, s.room].filter(Boolean).join(" \u00b7 ")}
                    </p>
                  </div>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => toggle(s.id)}
                    aria-pressed={on}
                    aria-label={on ? `Remove ${s.title} from saved` : `Save ${s.title}`}
                    className={clsx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                      "focus-visible:ring-2 focus-visible:ring-ring",
                      on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    <HugeiconsIcon icon={FavouriteIcon} size={13} strokeWidth={2} />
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
Programme.displayName = "Programme";

export default Programme;
