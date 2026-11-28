"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface TeamMember {
  name: string;
  /** one boolean per day */
  free: boolean[];
}

export interface TeamGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  people?: TeamMember[];
  days?: string[];
  title?: string;
  subtitle?: string;
  onChange?: (people: TeamMember[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS = ["M", "T", "W", "T", "F"];
const DEFAULT_PEOPLE: TeamMember[] = [
  { name: "Asha", free: [true, false, true, true, false] },
  { name: "Ben", free: [true, true, false, true, false] },
  { name: "Chloe", free: [false, true, true, true, true] },
  { name: "Dev", free: [true, false, true, true, false] },
];

const TeamGrid = React.forwardRef<HTMLDivElement, TeamGridProps>(
  ({ className, people = DEFAULT_PEOPLE, days = DEFAULT_DAYS, title = "Meeting", subtitle = "Who is free", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(people);

    const flip = (p: number, d: number) => {
      const next = list.map((m, i) => (i === p ? { ...m, free: m.free.map((f, j) => (j === d ? !f : f)) } : m));
      setList(next);
      onChange?.(next);
    };

    const totals = days.map((_, d) => list.filter((m) => m.free[d]).length);
    const best = Math.max(...totals);

    const col = "grid grid-cols-[3rem_repeat(5,minmax(0,1fr))] items-center";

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <div className={clsx(col, "border-b border-border py-1.5")}>
          <span />
          {days.map((d, i) => (
            <span key={i} className="text-center text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              {d}
            </span>
          ))}
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {list.map((m, p) => (
            <li key={m.name} className={clsx(col, "py-1.5")}>
              <span className="truncate text-xs text-foreground">{m.name}</span>
              {m.free.map((f, d) => (
                <motion.button
                  key={d}
                  type="button"
                  role="checkbox"
                  aria-checked={f}
                  aria-label={`${m.name} ${days[d]}`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => flip(p, d)}
                  className="mx-auto flex h-6 w-6 items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={clsx(
                      "block h-3 w-3 rounded-md border transition-colors duration-150",
                      f ? "border-foreground bg-foreground" : "border-border bg-transparent"
                    )}
                  />
                </motion.button>
              ))}
            </li>
          ))}
        </ul>

        <div className={clsx(col, "border-t border-border pt-1.5")}>
          <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">Free</span>
          {totals.map((t, d) => (
            <span
              key={d}
              className={clsx("text-center font-serif text-base tabular-nums", t === best ? "text-primary" : "text-foreground")}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
TeamGrid.displayName = "TeamGrid";

export { TeamGrid };
export default TeamGrid;
