"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

export interface SleepNight {
  day: string;
  hours: number;
}

export interface SleepWeekProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  nights?: SleepNight[];
  goal?: number;
  title?: string;
  subtitle?: string;
  onChange?: (nights: SleepNight[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const MAX = 12;

const DEFAULT_NIGHTS: SleepNight[] = [
  { day: "Mon", hours: 7 },
  { day: "Tue", hours: 6.5 },
  { day: "Wed", hours: 8 },
  { day: "Thu", hours: 5.5 },
  { day: "Fri", hours: 7.5 },
];

const SleepWeek = React.forwardRef<HTMLDivElement, SleepWeekProps>(
  ({ className, nights = DEFAULT_NIGHTS, goal = 8, title = "Sleep", subtitle = "Hours", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [rows, setRows] = React.useState(nights);
    const avg = rows.reduce((n, r) => n + r.hours, 0) / rows.length;

    const bump = (i: number, delta: number) => {
      const next = rows.map((r, k) => (k === i ? { ...r, hours: Math.min(MAX, Math.max(0, r.hours + delta)) } : r));
      setRows(next);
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

        <ul className="divide-y divide-dashed divide-border">
          {rows.map((r, i) => (
            <li key={r.day} className="py-2.5">
              <div className="flex items-center gap-2">
                <span className="w-9 shrink-0 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{r.day}</span>
                <span className="flex-1 font-serif text-lg leading-none tabular-nums text-foreground">{r.hours}</span>
                <div className="flex shrink-0 gap-1">
                  {[-0.5, 0.5].map((d) => (
                    <motion.button
                      key={d}
                      type="button"
                      aria-label={`${d < 0 ? "Less" : "More"} sleep on ${r.day}`}
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      transition={{ duration: 0.15, ease: EASE_OUT }}
                      onClick={() => bump(i, d)}
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <HugeiconsIcon icon={d < 0 ? MinusSignIcon : Add01Icon} size={14} />
                    </motion.button>
                  ))}
                </div>
              </div>
              <div className="relative mt-2 h-1 rounded-md bg-border">
                <motion.div
                  className={clsx("absolute inset-y-0 left-0 rounded-md", r.hours >= goal ? "bg-primary" : "bg-foreground")}
                  initial={false}
                  animate={{ width: `${(r.hours / MAX) * 100}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
SleepWeek.displayName = "SleepWeek";

export { SleepWeek };
export default SleepWeek;
