"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface HolidayItem {
  id: string | number;
  date: string;
  weekday: string;
  name: string;
}

export interface HolidaysProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  holidays?: HolidayItem[];
  title?: string;
  subtitle?: string;
  allowance?: number;
  onChange?: (taken: (string | number)[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_HOLIDAYS: HolidayItem[] = [
  { id: 1, date: "26 Jan", weekday: "Mon", name: "Republic Day" },
  { id: 2, date: "14 Mar", weekday: "Sat", name: "Holi" },
  { id: 3, date: "15 Aug", weekday: "Sat", name: "Freedom Day" },
  { id: 4, date: "2 Oct", weekday: "Fri", name: "Gandhi Day" },
  { id: 5, date: "8 Nov", weekday: "Sun", name: "Diwali" },
];

const Holidays = React.forwardRef<HTMLDivElement, HolidaysProps>(
  ({ className, holidays = DEFAULT_HOLIDAYS, title = "Holidays", subtitle = "Leave", allowance = 3, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [taken, setTaken] = React.useState<(string | number)[]>([]);

    const toggle = (id: string | number) => {
      const isOn = taken.includes(id);
      if (!isOn && taken.length >= allowance) return;
      const next = isOn ? taken.filter((t) => t !== id) : [...taken, id];
      setTaken(next);
      onChange?.(next);
    };

    const left = allowance - taken.length;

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
          <span className="shrink-0 font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">
            {left}
            <span className="ml-1 text-[10px] font-sans uppercase tracking-[0.14em] text-muted-foreground">left</span>
          </span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {holidays.map((h) => {
            const on = taken.includes(h.id);
            const blocked = !on && left === 0;
            return (
              <li key={h.id}>
                <motion.button
                  type="button"
                  aria-pressed={on}
                  disabled={blocked}
                  whileTap={reduceMotion || blocked ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => toggle(h.id)}
                  className={clsx(
                    "flex w-full items-center gap-3 px-1.5 py-2 text-left outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
                    on ? "bg-foreground text-background" : "text-foreground"
                  )}
                >
                  <span className="w-9 shrink-0">
                    <span className="block font-serif text-base leading-none tabular-nums">{h.date.split(" ")[0]}</span>
                    <span className={clsx("block text-[10px] uppercase tracking-[0.12em]", on ? "text-background/70" : "text-muted-foreground")}>
                      {h.date.split(" ")[1]}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{h.name}</span>
                    <span className={clsx("block text-[10px] uppercase tracking-[0.12em]", on ? "text-background/70" : "text-muted-foreground")}>
                      {on ? "Leave booked" : h.weekday}
                    </span>
                  </span>
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
Holidays.displayName = "Holidays";

export { Holidays };
export default Holidays;
