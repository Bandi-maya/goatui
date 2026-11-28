"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface SunDay {
  date: string;
  rise: string;
  set: string;
}
export interface SunMonth {
  label: string;
  days: SunDay[];
}

export interface SunTimesProps extends React.HTMLAttributes<HTMLDivElement> {
  months?: SunMonth[];
  title?: string;
  place?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_MONTHS: SunMonth[] = [
  {
    label: "November",
    days: [
      { date: "1", rise: "06:05", set: "17:48" },
      { date: "10", rise: "06:12", set: "17:42" },
      { date: "20", rise: "06:21", set: "17:38" },
      { date: "30", rise: "06:30", set: "17:37" },
    ],
  },
  {
    label: "December",
    days: [
      { date: "1", rise: "06:31", set: "17:37" },
      { date: "10", rise: "06:38", set: "17:38" },
      { date: "20", rise: "06:44", set: "17:42" },
      { date: "30", rise: "06:49", set: "17:47" },
    ],
  },
];

const mins = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

const SunTimes = React.forwardRef<HTMLDivElement, SunTimesProps>(
  ({ className, months = DEFAULT_MONTHS, title = "Daylight", place = "Hyderabad", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [i, setI] = React.useState(0);
    const month = months[i];

    const nav = (icon: typeof ArrowLeft01Icon, label: string, step: number) => {
      const next = i + step;
      const off = next < 0 || next >= months.length;
      return (
        <motion.button
          type="button"
          aria-label={label}
          disabled={off}
          whileTap={reduceMotion || off ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          onClick={() => setI(next)}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
        >
          <HugeiconsIcon icon={icon} size={14} />
        </motion.button>
      );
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
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{place}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {nav(ArrowLeft01Icon, "Previous month", -1)}
            {nav(ArrowRight01Icon, "Next month", 1)}
          </div>
        </div>

        <p className="mt-2 font-serif text-sm italic text-muted-foreground">{month.label}</p>

        <motion.ul
          key={month.label}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {month.days.map((d) => {
            const a = (mins(d.rise) / 1440) * 100;
            const b = (mins(d.set) / 1440) * 100;
            return (
              <li key={d.date} className="py-2.5">
                <div className="flex items-baseline gap-2">
                  <span className="w-5 shrink-0 font-serif text-base tabular-nums text-foreground">{d.date}</span>
                  <span className="min-w-0 flex-1 text-right text-xs tabular-nums text-muted-foreground">
                    {d.rise}
                    <span className="mx-1">to</span>
                    {d.set}
                  </span>
                </div>
                <span className="relative mt-1.5 block h-0.5 w-full bg-border">
                  <span className="absolute inset-y-0 bg-primary" style={{ left: `${a}%`, width: `${b - a}%` }} />
                </span>
              </li>
            );
          })}
        </motion.ul>
      </div>
    );
  }
);
SunTimes.displayName = "SunTimes";

export { SunTimes };
export default SunTimes;
