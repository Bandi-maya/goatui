"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface YearCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: Date | null;
  year?: number;
  onChange?: (date: Date) => void;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

// Kowalski motion rules: tiny stagger, ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.94 };

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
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

const YearCalendar = React.forwardRef<HTMLDivElement, YearCalendarProps>(
  ({ className, value, year, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [internalYear, setInternalYear] = React.useState(year ?? today.getFullYear());
    const shownYear = year ?? internalYear;
    const [internal, setInternal] = React.useState<Date | null>(value ?? today);
    const selected = value !== undefined ? value : internal;

    const pick = (date: Date) => {
      if (value === undefined) setInternal(date);
      onChange?.(date);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {/* Year header */}
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm sm:text-base font-bold tracking-tight text-foreground tabular-nums">
            {shownYear}
          </span>
          <div className="flex items-center gap-0.5">
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => setInternalYear((y) => y - 1)}
              aria-label="Previous year"
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => setInternalYear((y) => y + 1)}
              aria-label="Next year"
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
            </motion.button>
          </div>
        </div>

        {/* 12 mini months: 2 cols on phone, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-5">
          {MONTHS.map((label, month) => (
            <motion.div
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.2, ease: EASE_OUT, delay: reduceMotion ? 0 : month * 0.02 }}
              className="select-none"
            >
              <div className="mb-1 text-[11px] sm:text-xs font-bold text-foreground">{label}</div>
              <div className="grid grid-cols-7 gap-[3px] text-center">
                {DAYS.map((d, i) => (
                  <div key={i} className="text-[8px] font-bold uppercase text-muted-foreground/60">
                    {d}
                  </div>
                ))}
                {monthMatrix(shownYear, month).map(({ date, inMonth }, i) => {
                  const t = date.getTime();
                  const isSelected = !!selected && t === startOfDay(selected).getTime();
                  const isToday = t === today.getTime();
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => pick(date)}
                      aria-pressed={isSelected}
                      className={clsx(
                        "mx-auto flex aspect-square w-full max-w-[22px] sm:max-w-[24px] items-center justify-center rounded-full text-[8px] sm:text-[10px] outline-none transition-colors duration-100",
                        "focus-visible:ring-2 focus-visible:ring-ring",
                        !inMonth && "text-muted-foreground/30",
                        inMonth && !isSelected && "text-foreground/80 hover:bg-muted",
                        isSelected && "bg-primary font-bold text-primary-foreground",
                        !isSelected && isToday && "font-bold text-primary ring-1 ring-primary/40"
                      )}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
);
YearCalendar.displayName = "YearCalendar";

export default YearCalendar;
