"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

export interface ParkingMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Start time as minutes after midnight. */
  start?: number;
  /** Price per hour. */
  rate?: number;
  /** Minutes added per tap. */
  step?: number;
  /** Maximum stay in minutes. */
  max?: number;
  initial?: number;
  title?: string;
  subtitle?: string;
  onChange?: (minutes: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const clock = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const span = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60}` : ""}`);

const ParkingMeter = React.forwardRef<HTMLDivElement, ParkingMeterProps>(
  ({ className, start = 14 * 60 + 5, rate = 3, step = 15, max = 240, initial = 60, title = "Parking", subtitle = "Zone B", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [mins, setMins] = React.useState(initial);

    const bump = (d: number) => {
      const n = Math.min(max, Math.max(step, mins + d * step));
      setMins(n);
      onChange?.(n);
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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">${rate} / h</span>
        </div>

        <div className="border-b border-dashed border-border py-3">
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Pay until</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={mins}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="font-serif text-4xl leading-none tabular-nums text-foreground"
            >
              {clock(start + mins)}
            </motion.p>
          </AnimatePresence>
          <div className="relative mt-3 h-0.5 bg-border">
            <motion.div
              className="absolute inset-y-0 left-0 bg-foreground"
              initial={false}
              animate={{ width: `${(mins / max) * 100}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="min-w-0">
            <p className="font-serif text-lg leading-none tabular-nums text-foreground">${((mins / 60) * rate).toFixed(2)}</p>
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">{span(mins)}</p>
          </div>
          <div className="flex shrink-0 gap-1">
            {[-1, 1].map((d) => (
              <motion.button
                key={d}
                type="button"
                aria-label={d < 0 ? "Less time" : "More time"}
                disabled={d < 0 ? mins <= step : mins >= max}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => bump(d)}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
              >
                <HugeiconsIcon icon={d < 0 ? MinusSignIcon : Add01Icon} size={14} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
ParkingMeter.displayName = "ParkingMeter";

export { ParkingMeter };
export default ParkingMeter;
