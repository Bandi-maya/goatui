"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { MONTHS, WEEKDAYS_MIN, startOfDay, addMonths, monthMatrix } from "../lib/calendar-grid";

export interface MiniCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
}

const CARD_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]";
const TAP = { scale: 0.94 };

/** Compact single-month date picker. */
const MiniCalendar = React.forwardRef<HTMLDivElement, MiniCalendarProps>(
  ({ className, value, defaultValue, onChange, minDate, maxDate, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [internal, setInternal] = React.useState<Date | null>(defaultValue ?? today);
    const selected = value !== undefined ? value : internal;
    const [view, setView] = React.useState({
      year: (selected ?? today).getFullYear(),
      month: (selected ?? today).getMonth(),
    });

    const isDisabled = (date: Date) => {
      if (minDate && date < startOfDay(minDate)) return true;
      if (maxDate && date > startOfDay(maxDate)) return true;
      return false;
    };

    const pick = (date: Date) => {
      if (isDisabled(date)) return;
      if (value === undefined) setInternal(date);
      onChange?.(date);
    };

    const prev = addMonths(view.year, view.month, -1);
    const next = addMonths(view.year, view.month, 1);

    return (
      <div
        ref={ref}
        className={cn("inline-block w-[248px] rounded-md border border-border bg-card p-3", CARD_SHADOW, className)}
        {...props}
      >
        <div className="mb-2 flex items-end justify-between gap-2 border-b-2 border-foreground pb-1.5">
          <span className="min-w-0 whitespace-nowrap font-serif text-base leading-none text-foreground">
            {MONTHS[view.month]}
            <span className="ml-1 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {view.year}
            </span>
          </span>
          <div className="flex shrink-0 overflow-hidden rounded-md border border-border">
            <button
              type="button"
              onClick={() => setView({ year: prev.year, month: prev.month })}
              aria-label="Previous month"
              className="flex h-6 w-6 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeftIcon className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setView({ year: next.year, month: next.month })}
              aria-label="Next month"
              className="flex h-6 w-6 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRightIcon className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="grid select-none grid-cols-7 gap-0 text-center" role="grid" aria-label={`${MONTHS[view.month]} ${view.year}`}>
          {WEEKDAYS_MIN.map((d, i) => (
            <div key={i} className="pb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              {d}
            </div>
          ))}
          {monthMatrix(view.year, view.month).map(({ date, inMonth }, i) => {
            const t = date.getTime();
            const isSelected = !!selected && t === startOfDay(selected).getTime();
            const isToday = t === today.getTime();
            const disabled = isDisabled(date);
            return (
              <motion.button
                key={i}
                type="button"
                whileTap={reduceMotion || disabled ? undefined : TAP}
                disabled={disabled}
                onClick={() => pick(date)}
                aria-pressed={isSelected}
                aria-label={date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                className={cn(
                  "mx-auto flex h-5 w-5 items-center justify-center rounded-full font-serif text-xs outline-none transition-colors duration-100 sm:h-8 sm:w-8 sm:text-sm",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  !inMonth && "text-muted-foreground/40",
                  inMonth && !isSelected && !disabled && "text-foreground hover:bg-muted",
                  isSelected && "bg-foreground text-background",
                  !isSelected && isToday && "text-primary underline decoration-2 underline-offset-2",
                  disabled && "cursor-not-allowed opacity-30"
                )}
              >
                {date.getDate()}
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }
);
MiniCalendar.displayName = "MiniCalendar";

export { MiniCalendar };
