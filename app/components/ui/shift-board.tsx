"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface ShiftDay {
  day: string;
  date: string;
  shift: string;
}

export interface ShiftBoardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: ShiftDay[];
  options?: string[];
  title?: string;
  subtitle?: string;
  onChange?: (days: ShiftDay[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: ShiftDay[] = [
  { day: "Mon", date: "12", shift: "Early" },
  { day: "Tue", date: "13", shift: "Early" },
  { day: "Wed", date: "14", shift: "Off" },
  { day: "Thu", date: "15", shift: "Late" },
  { day: "Fri", date: "16", shift: "Late" },
];

const ShiftBoard = React.forwardRef<HTMLDivElement, ShiftBoardProps>(
  ({ className, days = DEFAULT_DAYS, options = ["Off", "Early", "Late"], title = "Shifts", subtitle = "Week 11", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [rows, setRows] = React.useState(days);
    const worked = rows.filter((r) => r.shift !== "Off").length;

    const cycle = (i: number) => {
      const next = rows.map((r, k) => (k === i ? { ...r, shift: options[(options.indexOf(r.shift) + 1) % options.length] } : r));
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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{worked} days</span>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {rows.map((r, i) => {
            const off = r.shift === "Off";
            return (
              <li key={r.day} className="flex items-center gap-3 py-2">
                <span className="w-10 shrink-0">
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{r.day}</span>
                  <span className="block font-serif text-lg leading-none tabular-nums text-foreground">{r.date}</span>
                </span>
                <span className="flex-1" />
                <motion.button
                  type="button"
                  aria-label={`${r.day} ${r.shift}, tap to change`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => cycle(i)}
                  className={clsx(
                    "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    off ? "border-border text-muted-foreground hover:text-foreground" : "border-foreground bg-foreground text-background"
                  )}
                >
                  {r.shift}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
ShiftBoard.displayName = "ShiftBoard";

export { ShiftBoard };
export default ShiftBoard;
