"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface RangeValue {
  from: Date | null;
  to: Date | null;
}

export interface RangeCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: RangeValue;
  onChange?: (range: RangeValue) => void;
  showTwoMonths?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const TAP = { scale: 0.96 };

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
function formatDate(date: Date | null) {
  if (!date) return "";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

const RangeCalendar = React.forwardRef<HTMLDivElement, RangeCalendarProps>(
  (
    {
      className,
      value,
      onChange,
      showTwoMonths = true,
      minDate,
      maxDate,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [internal, setInternal] = React.useState<RangeValue>(
      value ?? { from: today, to: new Date(today.getTime() + 4 * 86400000) }
    );
    const range = value ?? internal;
    const [view, setView] = React.useState({
      year: (range.from ?? today).getFullYear(),
      month: (range.from ?? today).getMonth(),
    });
    const [hoverDate, setHoverDate] = React.useState<Date | null>(null);

    const setRange = (r: RangeValue) => {
      if (value === undefined) setInternal(r);
      onChange?.(r);
    };

    const isDisabled = (date: Date) => {
      if (minDate && date < startOfDay(minDate)) return true;
      if (maxDate && date > startOfDay(maxDate)) return true;
      return false;
    };

    const pick = (date: Date) => {
      if (isDisabled(date)) return;
      if (!range.from || (range.from && range.to)) {
        setRange({ from: date, to: null });
      } else {
        const lo = date < range.from ? date : range.from;
        const hi = date < range.from ? range.from : date;
        setRange({ from: lo, to: hi });
      }
    };

    const prev = addMonths(view.year, view.month, -1);
    const next = addMonths(view.year, view.month, 1);

    const pickingEnd = range.from && !range.to;
    const effectiveEnd = range.to ?? (pickingEnd ? hoverDate : null);
    const lo = range.from && effectiveEnd ? Math.min(range.from.getTime(), effectiveEnd.getTime()) : null;
    const hi = range.from && effectiveEnd ? Math.max(range.from.getTime(), effectiveEnd.getTime()) : null;

    const nights = range.from && range.to
      ? Math.round((range.to.getTime() - range.from.getTime()) / 86400000)
      : 0;

    const renderMonth = (y: number, m: number, compact?: boolean) => (
      <div className={clsx("select-none w-full", compact ? "" : "sm:w-[264px] lg:w-[280px]")}>
        <div className="mb-2 border-b border-border pb-1 text-center font-serif text-sm sm:text-base italic text-foreground">
          {MONTHS[m]} {y}
        </div>
        <div className="grid grid-cols-7 gap-0 text-center">
          {DAYS.map((d) => (
            <div key={d} className="pb-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {d}
            </div>
          ))}
          {monthMatrix(y, m).map(({ date, inMonth }, i) => {
            const t = date.getTime();
            const isStart = lo !== null && t === lo;
            const isEnd = hi !== null && t === hi;
            const inRange = lo !== null && hi !== null && t > lo && t < hi;
            const isToday = t === today.getTime();
            const disabled = isDisabled(date);
            return (
              <div
                key={i}
                className={clsx(
                  "relative py-px",
                  inRange && "bg-muted",
                  isStart && hi !== null && hi !== lo && "rounded-l-full bg-muted",
                  isEnd && hi !== null && hi !== lo && "rounded-r-full bg-muted"
                )}
              >
                <motion.button
                  type="button"
                  whileTap={reduceMotion || disabled ? undefined : TAP}
                  disabled={disabled}
                  onClick={() => pick(date)}
                  onMouseEnter={() => setHoverDate(date)}
                  onMouseLeave={() => setHoverDate(null)}
                  aria-pressed={isStart || isEnd}
                  className={clsx(
                    "relative z-10 mx-auto flex h-5 w-5 sm:h-8 sm:w-8 items-center justify-center rounded-full font-serif text-xs sm:text-sm outline-none transition-colors duration-100",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    !inMonth && "text-muted-foreground/50",
                    inMonth && !isStart && !isEnd && !disabled && "text-foreground hover:bg-muted",
                    (isStart || isEnd) && "bg-foreground font-semibold text-background",
                    !isStart && !isEnd && isToday && "text-primary underline decoration-2 underline-offset-2",
                    disabled && "cursor-not-allowed opacity-30"
                  )}
                >
                  {date.getDate()}
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    );

    return (
      <div
        ref={ref}
        className={clsx(
          "inline-block w-full max-w-[340px] sm:max-w-fit rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {/* Header: range summary + chevron group */}
        <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-serif text-base sm:text-2xl leading-none tracking-tight text-foreground">
              {range.from
                ? `${formatDate(range.from)} - ${range.to ? formatDate(range.to) : "..."}`
                : "Pick a start date"}
            </span>
            {nights > 0 && (
              <span className="mt-1 block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {nights} {nights === 1 ? "night" : "nights"}
              </span>
            )}
          </span>
          <div className="flex shrink-0 overflow-hidden rounded-md border border-border">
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

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          {renderMonth(view.year, view.month, !showTwoMonths)}
          {showTwoMonths && (
            <div className="hidden sm:block">{renderMonth(next.year, next.month)}</div>
          )}
        </div>
      </div>
    );
  }
);
RangeCalendar.displayName = "RangeCalendar";

export default RangeCalendar;
