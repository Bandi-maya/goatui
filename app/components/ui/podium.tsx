"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface PodiumEntry {
  name: string;
  result: string;
}
export interface PodiumEvent {
  label: string;
  entries: PodiumEntry[];
}

export interface PodiumProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  events?: PodiumEvent[];
  title?: string;
  subtitle?: string;
  onChange?: (state: { event: string; showAll: boolean }) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_EVENTS: PodiumEvent[] = [
  {
    label: "100 m",
    entries: [
      { name: "Aarav Nair", result: "10.42" },
      { name: "Tomas Reyes", result: "10.51" },
      { name: "Kofi Mensah", result: "10.58" },
      { name: "Leo Brandt", result: "10.66" },
      { name: "Ravi Iyer", result: "10.71" },
    ],
  },
  {
    label: "200 m",
    entries: [
      { name: "Kofi Mensah", result: "20.88" },
      { name: "Aarav Nair", result: "20.97" },
      { name: "Ivo Petrov", result: "21.10" },
      { name: "Leo Brandt", result: "21.34" },
      { name: "Sam Okoye", result: "21.40" },
    ],
  },
];

const Podium = React.forwardRef<HTMLDivElement, PodiumProps>(
  ({ className, events = DEFAULT_EVENTS, title = "Results", subtitle = "Finals", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [idx, setIdx] = React.useState(0);
    const [showAll, setShowAll] = React.useState(false);
    const current = events[idx];
    const rows = showAll ? current.entries : current.entries.slice(0, 3);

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
          <button
            type="button"
            aria-pressed={showAll}
            onClick={() => {
              setShowAll(!showAll);
              onChange?.({ event: current.label, showAll: !showAll });
            }}
            className={clsx(
              "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
              showAll ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {showAll ? "Top 3" : "All"}
          </button>
        </div>

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {events.map((e, i) => (
            <button
              key={e.label}
              type="button"
              role="tab"
              aria-selected={idx === i}
              onClick={() => {
                setIdx(i);
                onChange?.({ event: e.label, showAll });
              }}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                idx === i ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {e.label}
              {idx === i && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <motion.ul
          key={idx}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {rows.map((r, i) => (
            <motion.li
              key={r.name}
              layout={!reduceMotion}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="flex items-center gap-3 py-2.5"
            >
              <span
                className={clsx(
                  "w-5 shrink-0 font-serif tabular-nums",
                  i < 3 ? "text-xl text-foreground" : "text-base text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-3">
                <span className="block truncate font-serif text-base text-foreground">{r.name}</span>
                <span className="block text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground sm:text-xs sm:normal-case sm:tracking-normal">{r.result}</span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    );
  }
);
Podium.displayName = "Podium";

export { Podium };
export default Podium;
