"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface MonthPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: { year: number; month: number } | null; // month: 0..11
  title?: string;
  onChange?: (value: { year: number; month: number } | null) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const MonthPicker = React.forwardRef<HTMLDivElement, MonthPickerProps>(
  (
    {
      className,
      defaultValue = null,
      title = "Month",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const now = new Date();
    const [year, setYear] = React.useState(now.getFullYear());
    const [value, setValue] = React.useState(defaultValue);

    const pick = (month: number) => {
      const next = value && value.year === year && value.month === month ? null : { year, month };
      setValue(next);
      onChange?.(next);
    };

    const isCurrentYear = year === now.getFullYear();
    const summary = value ? `${MONTHS[value.month]} ${value.year}` : null;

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
        <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-lg sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          </div>
          <div className="flex shrink-0 items-stretch overflow-hidden rounded-md border border-border">
            <button
              type="button"
              onClick={() => setYear((y) => y - 1)}
              aria-label="Previous year"
              className="flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
            </button>
            <span className="flex min-w-10 items-center justify-center border-x border-border font-serif text-sm tabular-nums text-foreground">
              {year}
            </span>
            <button
              type="button"
              onClick={() => setYear((y) => y + 1)}
              aria-label="Next year"
              className="flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 min-[420px]:grid-cols-4 gap-1.5">
          {MONTHS.map((label, month) => {
            const isSel = !!value && value.year === year && value.month === month;
            const isNow = isCurrentYear && month === now.getMonth();
            return (
              <motion.button
                key={label}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15, ease: EASE_OUT, delay: reduceMotion ? 0 : month * 0.02 }}
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => pick(month)}
                aria-pressed={isSel}
                className={clsx(
                  "rounded-none border-t-2 px-1 py-2.5 font-serif text-sm outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  isSel
                    ? "border-foreground bg-foreground text-background"
                    : isNow
                      ? "border-primary text-primary hover:bg-muted"
                      : "border-border text-foreground hover:border-foreground hover:bg-muted"
                )}
              >
                {label}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-border pt-2.5 font-serif text-sm italic text-foreground">
          <span className="min-w-0">{summary ?? <span className="text-muted-foreground">No month selected</span>}</span>
          {!isCurrentYear && (
            <button
              type="button"
              onClick={() => setYear(now.getFullYear())}
              className="shrink-0 whitespace-nowrap font-sans text-[10px] not-italic font-semibold uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              This year
            </button>
          )}
        </div>
      </div>
    );
  }
);
MonthPicker.displayName = "MonthPicker";

export default MonthPicker;
