"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface Habit {
  id: string | number;
  name: string;
  /** Seven booleans, Monday to Sunday. */
  days: boolean[];
}

export interface HabitStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  habits?: Habit[];
  title?: string;
  caption?: string;
  /** Index (0-6) of today, outlined in primary when unchecked. */
  today?: number;
  onChange?: (habits: Habit[]) => void;
}

const LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DEFAULT_HABITS: Habit[] = [
  { id: 1, name: "Read", days: [true, true, false, true, true, false, false] },
  { id: 2, name: "Walk", days: [true, false, true, true, false, false, false] },
  { id: 3, name: "Write", days: [false, true, true, true, true, false, false] },
];

const HabitStrip = React.forwardRef<HTMLDivElement, HabitStripProps>(
  ({ className, habits = DEFAULT_HABITS, title = "This week", caption = "Dec 1 to 7", today = 4, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [state, setState] = React.useState<Habit[]>(habits);

    const toggle = (hid: string | number, d: number) =>
      setState((prev) => {
        const next = prev.map((h) => (h.id === hid ? { ...h, days: h.days.map((v, i) => (i === d ? !v : v)) } : h));
        onChange?.(next);
        return next;
      });

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{caption}</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {state.map((h) => {
            const count = h.days.filter(Boolean).length;
            return (
              <li key={h.id} className="py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{h.name}</p>
                  <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{count} of 7</p>
                </div>
                <div className="mt-1.5 grid grid-cols-7 gap-1 sm:gap-1.5">
                  {h.days.map((on, d) => (
                    <motion.button
                      key={d}
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      onClick={() => toggle(h.id, d)}
                      aria-pressed={on}
                      aria-label={`${h.name}, ${DAY_NAMES[d]}`}
                      className={cn(
                        "aspect-square w-full rounded-md border font-serif text-[11px] sm:text-sm leading-none outline-none transition-colors duration-150",
                        "focus-visible:ring-2 focus-visible:ring-ring",
                        on
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                        d === today && !on && "border-primary text-primary"
                      )}
                    >
                      {LETTERS[d]}
                    </motion.button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
HabitStrip.displayName = "HabitStrip";

export { HabitStrip };
export default HabitStrip;
