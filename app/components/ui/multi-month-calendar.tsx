"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { motion, useReducedMotion } from "framer-motion";

export interface MultiMonthCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  monthCount?: number;
  title?: string;
}

// Kowalski motion rules: fast ease-out, honor reduced motion.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const POP = { duration: 0.15, ease: EASE_OUT };

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

const MultiMonthCalendar = React.forwardRef<HTMLDivElement, MultiMonthCalendarProps>(
  ({ className, defaultValue, onChange, monthCount = 3, title = "Quarter", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const initial = defaultValue ?? new Date();
    const [view, setView] = React.useState(() => new Date(initial.getFullYear(), initial.getMonth(), 1));
    const [selected, setSelected] = React.useState<Date | null>(initial);
    const today = new Date();

    const months = React.useMemo(
      () => Array.from({ length: monthCount }, (_, i) => new Date(view.getFullYear(), view.getMonth() + i, 1)),
      [view, monthCount]
    );

    const pick = (d: Date) => {
      setSelected(d);
      onChange?.(d);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-center justify-between gap-1">
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={POP}
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - monthCount, 1))}
            aria-label="Previous months"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="h-3.5 w-3.5" />
          </motion.button>
          <h3 className="min-w-0 text-center text-sm sm:text-base font-bold tracking-tight leading-tight text-foreground">
            {title}
          </h3>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={POP}
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + monthCount, 1))}
            aria-label="Next months"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {/* Months stack at 360, sit side by side from sm up */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-2">
          {months.map((month) => {
            const firstWeekday = month.getDay();
            const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
            return (
              <div key={`${month.getFullYear()}-${month.getMonth()}`}>
                <p className="mb-1 text-center text-[10px] sm:text-[11px] font-bold text-foreground">
                  {MONTHS[month.getMonth()].slice(0, 3)} {month.getFullYear()}
                </p>
                <div className="grid grid-cols-7 gap-0.5">
                  {WEEKDAYS.map((w, i) => (
                    <span key={i} className="text-center text-[8px] sm:text-[9px] font-semibold text-muted-foreground">
                      {w}
                    </span>
                  ))}
                  {Array.from({ length: firstWeekday }).map((_, i) => (
                    <span key={`pad-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const d = new Date(month.getFullYear(), month.getMonth(), i + 1);
                    const isSelected = selected ? sameDay(d, selected) : false;
                    const isToday = sameDay(d, today);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => pick(d)}
                        aria-pressed={isSelected}
                        className={clsx(
                          "mx-auto flex h-[18px] w-[18px] sm:h-5 sm:w-5 items-center justify-center rounded-full text-[9px] sm:text-[10px] font-medium outline-none transition-colors duration-150",
                          "focus-visible:ring-2 focus-visible:ring-ring",
                          isSelected
                            ? "bg-primary font-bold text-primary-foreground"
                            : isToday
                              ? "bg-muted font-bold text-foreground"
                              : "text-foreground hover:bg-muted"
                        )}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-2.5 rounded-lg bg-muted px-2.5 py-1.5 text-center text-[11px] sm:text-xs font-semibold text-foreground">
          {selected
            ? `${MONTHS[selected.getMonth()].slice(0, 3)} ${selected.getDate()}, ${selected.getFullYear()}`
            : "Pick a date"}
        </p>
      </div>
    );
  }
);
MultiMonthCalendar.displayName = "MultiMonthCalendar";

export default MultiMonthCalendar;
