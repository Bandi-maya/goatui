"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface WalkDay {
  day: string;
  steps: number;
}

export interface WalkWeekProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: WalkDay[];
  goal?: number;
  title?: string;
  subtitle?: string;
  onChange?: (day: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: WalkDay[] = [
  { day: "Mon", steps: 8400 },
  { day: "Tue", steps: 10600 },
  { day: "Wed", steps: 6200 },
  { day: "Thu", steps: 9200 },
  { day: "Fri", steps: 11800 },
];

const fmt = (n: number) => n.toLocaleString("en-US");

const WalkWeek = React.forwardRef<HTMLDivElement, WalkWeekProps>(
  ({ className, days = DEFAULT_DAYS, goal = 10000, title = "Walking", subtitle = "Steps", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sel, setSel] = React.useState(days.length - 1);
    const top = Math.max(goal, ...days.map((d) => d.steps)) * 1.05;
    const total = days.reduce((n, d) => n + d.steps, 0);
    const cur = days[sel];
    const diff = cur.steps - goal;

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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{fmt(total)}</span>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {days.map((d, i) => {
            const on = i === sel;
            return (
              <li key={d.day}>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${d.day}, ${fmt(d.steps)} steps`}
                  onClick={() => {
                    setSel(i);
                    onChange?.(d.day);
                  }}
                  className="flex w-full items-center gap-2 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className={clsx("w-8 shrink-0 text-[10px] uppercase tracking-[0.12em]", on ? "text-foreground" : "text-muted-foreground")}>{d.day}</span>
                  <span className="relative h-2 flex-1 rounded-md bg-border">
                    <motion.span
                      className={clsx("absolute inset-y-0 left-0 rounded-md", on ? "bg-foreground" : "bg-muted-foreground")}
                      initial={false}
                      animate={{ width: `${(d.steps / top) * 100}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                    />
                    <span className="absolute -inset-y-1 w-px bg-foreground" style={{ left: `${(goal / top) * 100}%` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-1 flex items-baseline justify-between gap-2 border-t border-border pt-2">
          <span className="font-serif text-lg leading-none tabular-nums text-foreground">{fmt(cur.steps)}</span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {diff >= 0 ? "Goal met" : `${fmt(-diff)} short`}
          </span>
        </div>
      </div>
    );
  }
);
WalkWeek.displayName = "WalkWeek";

export { WalkWeek };
export default WalkWeek;
