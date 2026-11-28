"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface SpendMonthProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Spend per day, index 0 is day 1. */
  amounts?: number[];
  /** Weekday of day 1, Monday = 0. */
  startDay?: number;
  month?: string;
  currency?: string;
  title?: string;
  onChange?: (day: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

const DEFAULT_AMOUNTS = [12, 0, 34, 8, 52, 90, 41, 0, 15, 22, 0, 61, 18, 75, 30, 9, 0, 44, 27, 83, 12, 0, 19, 36, 58, 21, 0, 14, 47, 25];

const level = (v: number, max: number) => (v === 0 ? 0 : v < max * 0.4 ? 1 : v < max * 0.75 ? 2 : 3);

const SpendMonth = React.forwardRef<HTMLDivElement, SpendMonthProps>(
  ({ className, amounts = DEFAULT_AMOUNTS, startDay = 2, month = "Mar", currency = "$", title = "Spending", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sel, setSel] = React.useState(13);
    const max = Math.max(...amounts);
    const total = amounts.reduce((n, v) => n + v, 0);
    const cells: (number | null)[] = [...Array(startDay).fill(null), ...amounts.map((_, i) => i)];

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
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{month}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {currency}
            {total}
          </span>
        </div>

        <div className="mx-auto mt-3 grid w-fit grid-cols-7 gap-0.5 sm:gap-1">
          {WEEK.map((d, i) => (
            <span key={i} className="flex h-4 w-5 items-center justify-center text-[10px] uppercase text-muted-foreground sm:w-8">
              {d}
            </span>
          ))}
          {cells.map((c, i) =>
            c === null ? (
              <span key={`b${i}`} className="h-5 w-5 sm:h-8 sm:w-8" />
            ) : (
              <motion.button
                key={c}
                type="button"
                aria-pressed={sel === c}
                aria-label={`${month} ${c + 1}, ${currency}${amounts[c]}`}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => {
                  setSel(c);
                  onChange?.(c + 1);
                }}
                className={clsx(
                  "h-5 w-5 rounded-md border outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring sm:h-8 sm:w-8",
                  level(amounts[c], max) === 0 && "border-border bg-transparent",
                  level(amounts[c], max) === 1 && "border-transparent bg-border",
                  level(amounts[c], max) === 2 && "border-transparent bg-muted-foreground",
                  level(amounts[c], max) === 3 && "border-transparent bg-foreground",
                  sel === c && "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                )}
              />
            )
          )}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-dashed border-border pt-2">
          <span className="font-serif text-base text-foreground">
            {month} {sel + 1}
          </span>
          <span className="font-serif text-lg leading-none tabular-nums text-foreground">
            {currency}
            {amounts[sel]}
          </span>
        </div>
      </div>
    );
  }
);
SpendMonth.displayName = "SpendMonth";

export { SpendMonth };
export default SpendMonth;
