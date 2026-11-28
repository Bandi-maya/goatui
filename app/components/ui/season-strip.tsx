"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface SeasonStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  title?: string;
  subtitle?: string;
  /** zero-based month indexes highlighted as the season */
  season?: number[];
  defaultValue?: number;
  onChange?: (month: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const SeasonStrip = React.forwardRef<HTMLDivElement, SeasonStripProps>(
  ({ className, title = "Best time", subtitle = "Kerala backwaters", season = [9, 10, 11, 0, 1], defaultValue, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sel, setSel] = React.useState<number | undefined>(defaultValue);
    const inSeason = (m: number) => season.includes(m);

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
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{subtitle}</p>
        </div>

        <div role="radiogroup" aria-label={title} className="mt-3 grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-6">
          {MONTHS.map((m, i) => {
            const on = sel === i;
            return (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={FULL[i]}
                onClick={() => {
                  setSel(i);
                  onChange?.(i);
                }}
                className="group flex flex-col items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <motion.span
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  className={clsx(
                    "flex h-7 w-full items-center justify-center rounded-md text-xs transition-colors duration-150",
                    on ? "bg-foreground text-background" : "text-foreground group-hover:bg-muted"
                  )}
                >
                  {m}
                </motion.span>
                <span className={clsx("h-0.5 w-full", inSeason(i) ? "bg-primary" : "bg-border")} />
              </button>
            );
          })}
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          <span className="h-0.5 w-4 bg-primary" /> In season
        </p>
      </div>
    );
  }
);
SeasonStrip.displayName = "SeasonStrip";

export { SeasonStrip };
export default SeasonStrip;
