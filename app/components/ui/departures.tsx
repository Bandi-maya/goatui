"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export type DepartureStatus = "On time" | "Delayed" | "Boarding";

export interface Departure {
  id: string | number;
  time: string; // "08:15"
  destination: string;
  gate: string;
  status: DepartureStatus;
  note?: string; // e.g. "08:40"
}

export interface DeparturesProps extends React.HTMLAttributes<HTMLDivElement> {
  departures?: Departure[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DEPARTURES: Departure[] = [
  { id: 1, time: "08:15", destination: "Lisbon", gate: "B4", status: "Boarding" },
  { id: 2, time: "08:40", destination: "Oslo", gate: "A12", status: "Delayed", note: "09:10" },
  { id: 3, time: "09:05", destination: "Nairobi", gate: "C2", status: "On time" },
  { id: 4, time: "09:30", destination: "Osaka", gate: "A7", status: "On time" },
  { id: 5, time: "09:55", destination: "Lima", gate: "B9", status: "Delayed", note: "10:35" },
];

const FILTERS = ["All", "Delayed"] as const;

const Departures = React.forwardRef<HTMLDivElement, DeparturesProps>(
  ({ className, departures = DEFAULT_DEPARTURES, title = "Departures", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All");
    const rows = filter === "All" ? departures : departures.filter((d) => d.status === "Delayed");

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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {rows.length} flights
          </p>
        </div>

        <div className="mt-2.5 grid grid-cols-2 overflow-hidden rounded-md border border-border" role="tablist" aria-label="Filter">
          {FILTERS.map((f, i) => {
            const active = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={clsx(
                  "px-2 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  i > 0 && "border-l border-border",
                  active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {f}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={filter}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="mt-2 divide-y divide-dashed divide-border"
          >
            {rows.map((d) => {
              const late = d.status === "Delayed";
              const go = d.status === "Boarding";
              return (
                <li key={d.id} className="flex items-baseline gap-3 py-2.5">
                  <span
                    className={clsx(
                      "w-11 shrink-0 font-serif text-sm sm:text-lg leading-tight tabular-nums",
                      late ? "text-muted-foreground line-through decoration-1" : "text-foreground"
                    )}
                  >
                    {d.time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{d.destination}</p>
                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      Gate {d.gate}
                      <span className="block whitespace-nowrap sm:hidden">
                        {late && d.note ? `now ${d.note}` : d.status}
                      </span>
                    </p>
                  </div>
                  <span
                    className={clsx(
                      "hidden sm:block shrink-0 whitespace-nowrap text-right text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em]",
                      go ? "text-primary" : late ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {late && d.note ? (
                      <span className="font-serif text-sm sm:text-base normal-case tracking-normal tabular-nums">{d.note}</span>
                    ) : (
                      d.status
                    )}
                  </span>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    );
  }
);
Departures.displayName = "Departures";

export { Departures };
export default Departures;
