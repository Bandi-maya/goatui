"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface MiniCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: Date | null;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

const TAP = { scale: 0.94 };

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

const MiniCalendar = React.forwardRef<HTMLDivElement, MiniCalendarProps>(
  ({ className, value, onChange, minDate, maxDate, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [internal, setInternal] = React.useState<Date | null>(value ?? today);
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
        className={clsx(
          "inline-block w-[248px] rounded-md border border-border bg-card p-3",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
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
              <HugeiconsIcon icon={ArrowLeft01Icon} size={12} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => setView({ year: next.year, month: next.month })}
              aria-label="Next month"
              className="flex h-6 w-6 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0 text-center select-none">
          {DAYS.map((d, i) => (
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
                className={clsx(
                  "mx-auto flex h-5 w-5 sm:h-8 sm:w-8 items-center justify-center rounded-full font-serif text-xs sm:text-sm outline-none transition-colors duration-100",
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

export default MiniCalendar;
