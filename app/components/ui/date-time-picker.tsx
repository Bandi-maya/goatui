"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { motion, useReducedMotion } from "framer-motion";

export interface DateTimePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel, honor reduced motion.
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

const DateTimePicker = React.forwardRef<HTMLDivElement, DateTimePickerProps>(
  ({ className, defaultValue, onChange, title = "Schedule", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const initial = defaultValue ?? new Date();
    const [view, setView] = React.useState(() => new Date(initial.getFullYear(), initial.getMonth(), 1));
    const [day, setDay] = React.useState<Date | null>(initial);
    const [hour, setHour] = React.useState(((initial.getHours() + 11) % 12) + 1);
    const [minute, setMinute] = React.useState(initial.getMinutes() - (initial.getMinutes() % 5));
    const [meridiem, setMeridiem] = React.useState<"AM" | "PM">(initial.getHours() >= 12 ? "PM" : "AM");

    const today = new Date();
    const firstWeekday = view.getDay();
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();

    const commit = React.useCallback(
      (d: Date | null, h: number, m: number, mer: "AM" | "PM") => {
        if (!d) return;
        const out = new Date(d);
        let hh = h % 12;
        if (mer === "PM") hh += 12;
        out.setHours(hh, m, 0, 0);
        onChange?.(out);
      },
      [onChange]
    );

    const pickDay = (n: number) => {
      const d = new Date(view.getFullYear(), view.getMonth(), n);
      setDay(d);
      commit(d, hour, minute, meridiem);
    };
    const pickHour = (h: number) => {
      setHour(h);
      commit(day, h, minute, meridiem);
    };
    const pickMinute = (m: number) => {
      setMinute(m);
      commit(day, hour, m, meridiem);
    };
    const pickMeridiem = (mer: "AM" | "PM") => {
      setMeridiem(mer);
      commit(day, hour, minute, mer);
    };

    const hours = Array.from({ length: 12 }, (_, i) => i + 1);
    const minutes = Array.from({ length: 12 }, (_, i) => i * 5);

    const summary = day
      ? `${MONTHS[day.getMonth()].slice(0, 3)} ${day.getDate()}, ${hour}:${String(minute).padStart(2, "0")} ${meridiem}`
      : "Pick a date and time";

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
        <h3 className="mb-2 border-b-2 border-foreground pb-2 font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>

        {/* Month header */}
        <div className="mb-1.5 flex items-center justify-between gap-1">
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={POP}
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
            aria-label="Previous month"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="h-3.5 w-3.5" />
          </motion.button>
          <p className="min-w-0 text-center font-serif text-sm sm:text-base italic leading-tight text-foreground">
            {MONTHS[view.getMonth()]} {view.getFullYear()}
          </p>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={POP}
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
            aria-label="Next month"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {/* Day grid: cells shrink to fit narrow widths */}
        <div className="grid grid-cols-7 gap-0.5">
          {WEEKDAYS.map((w, i) => (
            <span key={i} className="pb-0.5 text-center text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              {w}
            </span>
          ))}
          {Array.from({ length: firstWeekday }).map((_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const n = i + 1;
            const d = new Date(view.getFullYear(), view.getMonth(), n);
            const selected = day ? sameDay(d, day) : false;
            const isToday = sameDay(d, today);
            return (
              <button
                key={n}
                type="button"
                onClick={() => pickDay(n)}
                aria-pressed={selected}
                className={clsx(
                  "mx-auto flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full font-serif text-xs sm:text-sm outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "bg-foreground text-background"
                    : isToday
                      ? "text-primary underline decoration-2 underline-offset-2"
                      : "text-foreground hover:bg-muted"
                )}
              >
                {n}
              </button>
            );
          })}
        </div>

        {/* Time columns: three compact pickers side by side */}
        <div className="mt-2.5 border-t border-border pt-2.5">
          <p className="mb-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Time
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="max-h-28 overflow-y-auto rounded-md border border-border">
              {hours.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => pickHour(h)}
                  aria-pressed={h === hour}
                  className={clsx(
                    "block w-full py-1 text-center font-serif text-sm outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                    h === hour ? "bg-foreground text-background" : "text-foreground hover:bg-muted"
                  )}
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="max-h-28 overflow-y-auto rounded-md border border-border">
              {minutes.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => pickMinute(m)}
                  aria-pressed={m === minute}
                  className={clsx(
                    "block w-full py-1 text-center font-serif text-sm tabular-nums outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                    m === minute ? "bg-foreground text-background" : "text-foreground hover:bg-muted"
                  )}
                >
                  {String(m).padStart(2, "0")}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-1 self-start">
              {(["AM", "PM"] as const).map((mer) => (
                <button
                  key={mer}
                  type="button"
                  onClick={() => pickMeridiem(mer)}
                  aria-pressed={mer === meridiem}
                  className={clsx(
                    "rounded-md border px-2 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.1em] outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    mer === meridiem
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground hover:bg-muted"
                  )}
                >
                  {mer}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-2.5 border-t-2 border-foreground pt-2.5 text-center font-serif text-sm sm:text-base italic text-foreground">
          {summary}
        </p>
      </div>
    );
  }
);
DateTimePicker.displayName = "DateTimePicker";

export default DateTimePicker;
