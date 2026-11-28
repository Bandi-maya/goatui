"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface LapLogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Lap times in seconds, revealed one per tap. */
  laps?: number[];
  title?: string;
  subtitle?: string;
  onChange?: (shown: number[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const fmt = (s: number) => {
  const m = Math.floor(s / 60);
  const r = (s - m * 60).toFixed(2).padStart(5, "0");
  return `${m}:${r}`;
};

const LapLog = React.forwardRef<HTMLDivElement, LapLogProps>(
  ({ className, laps = [92.41, 90.18, 91.77, 89.64, 90.9], title = "Laps", subtitle = "Track day", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [count, setCount] = React.useState(3);
    const shown = laps.slice(0, count);
    const best = shown.length ? Math.min(...shown) : null;

    const update = (n: number) => {
      setCount(n);
      onChange?.(laps.slice(0, n));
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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{count} laps</span>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {shown.map((t, i) => {
              const isBest = t === best;
              return (
                <motion.li
                  key={i}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex items-baseline gap-3 py-2.5"
                >
                  <span className="w-4 shrink-0 text-[10px] tabular-nums tracking-[0.1em] text-muted-foreground">{i + 1}</span>
                  <span className={clsx("flex-1 font-serif text-lg leading-none tabular-nums", isBest ? "text-foreground" : "text-muted-foreground")}>{fmt(t)}</span>
                  {isBest && <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-primary">Best</span>}
                </motion.li>
              );
            })}
          </AnimatePresence>
          {shown.length === 0 && <li className="py-2.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">No laps yet</li>}
        </ul>

        <div className="mt-2 flex gap-1 border-t border-border pt-2">
          <button
            type="button"
            onClick={() => update(Math.min(laps.length, count + 1))}
            disabled={count >= laps.length}
            className="h-7 w-16 rounded-md border border-foreground bg-foreground text-[10px] uppercase tracking-[0.12em] text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            Lap
          </button>
          <button
            type="button"
            onClick={() => update(0)}
            className="h-7 w-16 rounded-md border border-border text-[10px] uppercase tracking-[0.12em] text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear
          </button>
        </div>
      </div>
    );
  }
);
LapLog.displayName = "LapLog";

export { LapLog };
export default LapLog;
