"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface MoodBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: string[];
  values?: number[];
  labels?: string[];
  title?: string;
  subtitle?: string;
  onChange?: (values: number[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const MoodBars = React.forwardRef<HTMLDivElement, MoodBarsProps>(
  (
    {
      className,
      days = ["M", "T", "W", "T", "F", "S", "S"],
      values = [3, 4, 2, 3, 5, 4, 0],
      labels = ["None", "Low", "Meh", "Okay", "Good", "Great"],
      title = "Mood",
      subtitle = "This week",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [vals, setVals] = React.useState(values);
    const logged = vals.filter((v) => v > 0);
    const avg = logged.length ? logged.reduce((n, v) => n + v, 0) / logged.length : 0;
    const max = labels.length - 1;

    const cycle = (i: number) => {
      const next = vals.map((v, k) => (k === i ? (v + 1) % labels.length : v));
      setVals(next);
      onChange?.(next);
    };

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
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">avg {avg.toFixed(1)}</span>
        </div>

        <div className="mt-3 flex justify-between gap-1">
          {vals.map((v, i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={`${days[i]} day ${i + 1}: ${labels[v]}, tap to change`}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              onClick={() => cycle(i)}
              className="flex w-5 flex-col items-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-8"
            >
              <span className="relative block h-20 w-full rounded-md bg-border">
                <motion.span
                  className="absolute inset-x-0 bottom-0 rounded-md bg-foreground"
                  initial={false}
                  animate={{ height: `${(v / max) * 100}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                />
              </span>
              <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{days[i]}</span>
            </motion.button>
          ))}
        </div>

        <p className="mt-3 border-t border-dashed border-border pt-2 font-serif text-base text-foreground">
          {logged.length ? `${logged.length} of ${vals.length} days logged` : "Nothing logged"}
        </p>
      </div>
    );
  }
);
MoodBars.displayName = "MoodBars";

export { MoodBars };
export default MoodBars;
