"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { MONTHS_SHORT, WEEKDAYS_MIN, startOfDay, monthMatrix } from "../lib/calendar-grid";

export interface YearCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date;
  year?: number;
  onChange?: (date: Date) => void;
}

const CARD_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]";
// Kowalski motion rules: tiny stagger, ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.94 };

/** Twelve mini month grids for a whole year. */
const YearCalendar = React.forwardRef<HTMLDivElement, YearCalendarProps>(
  ({ className, value, defaultValue, year, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [internalYear, setInternalYear] = React.useState(year ?? today.getFullYear());
    const shownYear = year ?? internalYear;
    const [internal, setInternal] = React.useState<Date | null>(defaultValue ?? today);
    const selected = value !== undefined ? value : internal;

    const pick = (date: Date) => {
      if (value === undefined) setInternal(date);
      onChange?.(date);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full rounded-md border border-border bg-card p-3 sm:p-4", CARD_SHADOW, className)}
        {...props}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold tabular-nums tracking-tight text-foreground sm:text-base">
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
              <ChevronLeftIcon className="h-3.5 w-3.5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => setInternalYear((y) => y + 1)}
              aria-label="Next year"
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {MONTHS_SHORT.map((label, month) => (
            <motion.div
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.2, ease: EASE_OUT, delay: reduceMotion ? 0 : month * 0.02 }}
              className="select-none"
            >
              <div className="mb-1 text-[11px] font-bold text-foreground sm:text-xs">{label}</div>
              <div className="grid grid-cols-7 gap-[3px] text-center">
                {WEEKDAYS_MIN.map((d, i) => (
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
                      aria-label={date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                      className={cn(
                        "mx-auto flex aspect-square w-full max-w-[22px] items-center justify-center rounded-full text-[8px] outline-none transition-colors duration-100 sm:max-w-[24px] sm:text-[10px]",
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

export { YearCalendar };
