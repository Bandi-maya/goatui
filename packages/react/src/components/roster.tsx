"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export type Shift = "off" | "am" | "pm";

export interface RosterPerson {
  id: string;
  name: string;
  shifts: Shift[]; // 7 entries, Monday first
}

export interface RosterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: RosterPerson[];
  title?: string;
  onChange?: (people: RosterPerson[]) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const NEXT: Record<Shift, Shift> = { off: "am", am: "pm", pm: "off" };
const SHIFT_CLS: Record<Shift, string> = {
  off: "border-border bg-card text-transparent hover:bg-muted",
  am: "border-primary/40 bg-primary/15 text-foreground",
  pm: "border-primary bg-primary text-primary-foreground",
};
const SHIFT_LABEL: Record<Shift, string> = { off: "Off", am: "AM", pm: "PM" };

const DEFAULT_PEOPLE: RosterPerson[] = [
  { id: "a", name: "Asha", shifts: ["am", "am", "off", "pm", "pm", "off", "off"] },
  { id: "b", name: "Dev", shifts: ["pm", "off", "am", "am", "off", "pm", "off"] },
  { id: "c", name: "Ira", shifts: ["off", "pm", "pm", "off", "am", "am", "off"] },
  { id: "d", name: "Kabir", shifts: ["am", "off", "pm", "pm", "am", "off", "off"] },
];

const Roster = React.forwardRef<HTMLDivElement, RosterProps>(
  ({ className, defaultValue = DEFAULT_PEOPLE, title = "Shifts", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [people, setPeople] = React.useState<RosterPerson[]>(defaultValue);

    const cycle = (pi: number, di: number) => {
      const next = people.map((p, i) =>
        i === pi ? { ...p, shifts: p.shifts.map((s, j) => (j === di ? NEXT[s] : s)) } : p
      );
      setPeople(next);
      onChange?.(next);
    };
    const hours = (p: RosterPerson) => p.shifts.filter((s) => s !== "off").length * 8;

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground">Tap to change</p>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-1 sm:ml-[96px] sm:gap-1.5" aria-hidden>
          {DAYS.map((d, i) => (
            <span key={i} className="text-center text-[9px] sm:text-[10px] font-bold text-muted-foreground/70">
              {d}
            </span>
          ))}
        </div>

        <ul className="mt-1 space-y-2">
          {people.map((p, pi) => (
            <li key={p.id} className="sm:flex sm:items-center sm:gap-2">
              <div className="flex items-baseline justify-between gap-2 sm:block sm:w-[88px] sm:shrink-0">
                <span className="text-[11px] sm:text-xs font-semibold text-foreground">{p.name}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground sm:block">{hours(p)}h</span>
              </div>
              <div className="mt-0.5 grid flex-1 grid-cols-7 gap-1 sm:mt-0 sm:gap-1.5">
                {p.shifts.map((s, di) => (
                  <motion.button
                    key={di}
                    type="button"
                    aria-label={`${p.name}, day ${di + 1}: ${SHIFT_LABEL[s]}`}
                    whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    onClick={() => cycle(pi, di)}
                    className={cn(
                      "flex h-6 items-center justify-center rounded-md border text-[8px] sm:h-8 sm:text-[10px] font-bold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                      SHIFT_CLS[s]
                    )}
                  >
                    {SHIFT_LABEL[s] === "Off" ? "" : SHIFT_LABEL[s]}
                  </motion.button>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-end gap-2.5 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-[3px] border border-primary/40 bg-primary/15" />
            AM
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-primary" />
            PM
          </span>
        </div>
      </div>
    );
  }
);
Roster.displayName = "Roster";

export { Roster };
export default Roster;
