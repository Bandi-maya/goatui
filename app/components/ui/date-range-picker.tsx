"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface DateRangePreset {
  label: string;
  range: () => DateRange;
}

export interface DateRangePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  placeholder?: string;
  presets?: DateRangePreset[];
  numberOfMonths?: 1 | 2;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Kowalski motion rules: quick ease-out popover, no overshoot, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const POPOVER_IN = { duration: 0.16, ease: EASE_OUT };
const TAP = { scale: 0.96 };

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}
function isSameDay(a: Date | null, b: Date | null) {
  return !!a && !!b && startOfDay(a).getTime() === startOfDay(b).getTime();
}
function addDays(date: Date, n: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return startOfDay(d);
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
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

const DEFAULT_PRESETS: DateRangePreset[] = [
  { label: "Today", range: () => ({ from: startOfDay(new Date()), to: startOfDay(new Date()) }) },
  { label: "Yesterday", range: () => ({ from: addDays(new Date(), -1), to: addDays(new Date(), -1) }) },
  { label: "Last 7 days", range: () => ({ from: addDays(new Date(), -6), to: startOfDay(new Date()) }) },
  { label: "Last 30 days", range: () => ({ from: addDays(new Date(), -29), to: startOfDay(new Date()) }) },
  {
    label: "This month",
    range: () => {
      const now = new Date();
      return { from: startOfDay(new Date(now.getFullYear(), now.getMonth(), 1)), to: startOfDay(now) };
    },
  },
  {
    label: "Last month",
    range: () => {
      const now = new Date();
      return {
        from: startOfDay(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
        to: startOfDay(new Date(now.getFullYear(), now.getMonth(), 0)),
      };
    },
  },
];

function MonthGrid({
  year,
  month,
  range,
  hoverDate,
  onPick,
  onHover,
  compact,
}: {
  year: number;
  month: number;
  range: DateRange;
  hoverDate: Date | null;
  onPick: (date: Date) => void;
  onHover: (date: Date | null) => void;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const today = startOfDay(new Date());
  const cells = monthMatrix(year, month);
  const pickingEnd = range.from && !range.to;
  const effectiveEnd = range.to ?? (pickingEnd ? hoverDate : null);
  const lo = range.from && effectiveEnd ? Math.min(range.from.getTime(), effectiveEnd.getTime()) : null;
  const hi = range.from && effectiveEnd ? Math.max(range.from.getTime(), effectiveEnd.getTime()) : null;

  return (
    <div className={clsx("select-none", compact ? "w-[248px]" : "w-[264px] sm:w-[280px]")}>
      <div className="grid grid-cols-7 gap-0 text-center">
        {DAYS.map((d) => (
          <div
            key={d}
            className="pb-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            {d}
          </div>
        ))}
        {cells.map(({ date, inMonth }, i) => {
          const t = date.getTime();
          const isStart = lo !== null && t === lo;
          const isEnd = hi !== null && t === hi;
          const inRange = lo !== null && hi !== null && t > lo && t < hi;
          const isToday = t === today.getTime();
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
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => onPick(date)}
                onMouseEnter={() => onHover(date)}
                onMouseLeave={() => onHover(null)}
                aria-pressed={isStart || isEnd}
                className={clsx(
                  "relative z-10 mx-auto flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full font-serif text-sm outline-none transition-colors duration-100",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  !inMonth && "text-muted-foreground/50",
                  inMonth && !isStart && !isEnd && "text-foreground hover:bg-muted",
                  (isStart || isEnd) && "bg-foreground text-background",
                  !isStart && !isEnd && isToday && "text-primary underline decoration-2 underline-offset-2"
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
}

const DateRangePicker = React.forwardRef<HTMLDivElement, DateRangePickerProps>(
  (
    {
      className,
      value,
      onChange,
      placeholder = "Select date range",
      presets = DEFAULT_PRESETS,
      numberOfMonths = 2,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const today = startOfDay(new Date());
    const [open, setOpen] = React.useState(false);
    const [internal, setInternal] = React.useState<DateRange>(
      value ?? { from: addDays(today, -6), to: today }
    );
    const range = value ?? internal;
    const [view, setView] = React.useState(() => ({
      year: (range.from ?? today).getFullYear(),
      month: (range.from ?? today).getMonth(),
    }));
    const [hoverDate, setHoverDate] = React.useState<Date | null>(null);
    const [flip, setFlip] = React.useState(false);
    const [mounted, setMounted] = React.useState(false);
    const [coords, setCoords] = React.useState({ top: 0, left: 0 });
    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const popoverRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => setMounted(true), []);

    const setRange = (r: DateRange) => {
      if (value === undefined) setInternal(r);
      onChange?.(r);
    };

    // Position the portal popover from the trigger rect; flip above only when
    // there is more room above, and clamp horizontally inside the viewport.
    const updatePosition = React.useCallback(() => {
      if (!triggerRef.current || !popoverRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const content = popoverRef.current.getBoundingClientRect();
      const gap = 8;
      let top = rect.bottom + gap;
      const below = window.innerHeight - rect.bottom - gap;
      const above = rect.top - gap;
      const needsFlip = content.height > below && above > below;
      setFlip(needsFlip);
      if (needsFlip) top = rect.top - content.height - gap;
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - content.width - 8));
      setCoords({ top, left });
    }, []);

    React.useEffect(() => {
      if (!open) return;
      updatePosition();
      const timer = setTimeout(updatePosition, 30);
      window.addEventListener("resize", updatePosition);
      window.addEventListener("scroll", updatePosition, true);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", updatePosition);
        window.removeEventListener("scroll", updatePosition, true);
      };
    }, [open, updatePosition]);

    // Close on outside click and Escape.
    React.useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    const pick = (date: Date) => {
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

    const label =
      range.from && range.to
        ? `${formatDate(range.from)} - ${formatDate(range.to)}`
        : range.from
          ? `${formatDate(range.from)} - ...`
          : placeholder;

    return (
      <div ref={rootRef} className={clsx("relative inline-block w-full max-w-[300px]", className)} {...props}>
        <div ref={ref}>
          <motion.button
            ref={triggerRef}
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.99 }}
            onClick={() => setOpen((o) => !o)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={clsx(
              "flex w-full items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2 text-left text-xs sm:text-sm shadow-[0_1px_2px_rgba(16,24,40,0.05)] outline-none transition-colors duration-150",
              "hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring",
              open && "ring-2 ring-ring"
            )}
          >
            <span className="text-muted-foreground">
              <HugeiconsIcon icon={Calendar01Icon} size={16} strokeWidth={1.8} />
            </span>
            <span className={clsx("flex-1 truncate", range.from ? "text-foreground" : "text-muted-foreground")}>
              {label}
            </span>
          </motion.button>

          {mounted &&
            createPortal(
              <AnimatePresence>
                {open && (
                  <motion.div
                    ref={popoverRef}
                    role="dialog"
                    aria-label="Choose date range"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: flip ? 6 : -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: flip ? 6 : -6, scale: 0.98 }}
                    transition={POPOVER_IN}
                    style={{ top: coords.top, left: coords.left, transformOrigin: flip ? "bottom left" : "top left" }}
                    className={clsx(
                      "fixed z-50 max-w-[calc(100vw-1rem)] overflow-x-auto rounded-md border border-border bg-popover p-3 sm:p-4",
                      "shadow-[0_2px_4px_rgba(16,24,40,0.04),0_16px_40px_-12px_rgba(16,24,40,0.18)]"
                    )}
                  >
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {/* Presets: side list on desktop, wrapping chips on mobile */}
                  <div className="order-2 sm:order-1 grid grid-cols-3 sm:flex sm:flex-col gap-1 sm:w-32 sm:border-r sm:border-border sm:pr-3">
                    {presets.map((preset) => {
                      const r = preset.range();
                      const active = isSameDay(r.from, range.from) && isSameDay(r.to, range.to);
                      return (
                        <motion.button
                          key={preset.label}
                          type="button"
                          whileTap={reduceMotion ? undefined : TAP}
                          onClick={() => {
                            setRange(preset.range());
                            const f = preset.range().from ?? today;
                            setView({ year: f.getFullYear(), month: f.getMonth() });
                          }}
                          className={clsx(
                            "rounded-md px-2.5 sm:px-2 py-1 sm:py-1.5 text-center sm:text-left text-[11px] sm:text-xs font-semibold whitespace-nowrap outline-none transition-colors duration-100",
                            "focus-visible:ring-2 focus-visible:ring-ring",
                            active
                              ? "bg-foreground text-background"
                              : "border border-border sm:border-transparent sm:bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {preset.label}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Months */}
                  <div className="order-1 sm:order-2">
                    <div className="mb-2 flex items-center justify-between border-b-2 border-foreground pb-2">
                      <motion.button
                        type="button"
                        whileTap={reduceMotion ? undefined : TAP}
                        onClick={() => setView({ year: prev.year, month: prev.month })}
                        aria-label="Previous month"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
                      </motion.button>
                      <div className="flex gap-6 sm:gap-10 font-serif text-base sm:text-lg text-foreground">
                        <span>
                          {MONTHS[view.month]} {view.year}
                        </span>
                        {numberOfMonths === 2 && (
                          <span className="hidden sm:inline">
                            {MONTHS[next.month]} {next.year}
                          </span>
                        )}
                      </div>
                      <motion.button
                        type="button"
                        whileTap={reduceMotion ? undefined : TAP}
                        onClick={() => setView({ year: next.year, month: next.month })}
                        aria-label="Next month"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
                      </motion.button>
                    </div>
                    <div className="flex gap-4 sm:gap-6">
                      <MonthGrid
                        year={view.year}
                        month={view.month}
                        range={range}
                        hoverDate={hoverDate}
                        onPick={pick}
                        onHover={setHoverDate}
                      />
                      {numberOfMonths === 2 && (
                        <div className="hidden sm:block">
                          <MonthGrid
                            year={next.year}
                            month={next.month}
                            range={range}
                            hoverDate={hoverDate}
                            onPick={pick}
                            onHover={setHoverDate}
                          />
                        </div>
                      )}
                    </div>

                    {/* Footer: selection summary + capsule actions */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t-2 border-foreground pt-3">
                      <span className="w-full font-serif text-sm italic text-foreground sm:w-auto sm:truncate">
                        {range.from ? `${formatDate(range.from)}${range.to ? ` - ${formatDate(range.to)}` : " - ..."}` : "No dates selected"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <motion.button
                          type="button"
                          whileTap={reduceMotion ? undefined : TAP}
                          onClick={() => setRange({ from: null, to: null })}
                          className="inline-flex items-center gap-1 rounded-md px-2 sm:px-3 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
                          Clear
                        </motion.button>
                        <motion.button
                          type="button"
                          whileTap={reduceMotion ? undefined : TAP}
                          disabled={!range.from || !range.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-md bg-foreground px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-background outline-none transition-opacity hover:opacity-90 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />
                          Apply
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body
            )}
        </div>
      </div>
    );
  }
);
DateRangePicker.displayName = "DateRangePicker";

export default DateRangePicker;
