"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface BusRun {
  id: string;
  time: string;
  route: string;
  stop: string;
  status: string;
}

export interface BusBoardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  runs?: BusRun[];
  title?: string;
  subtitle?: string;
  onChange?: (stop: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_BUSES: BusRun[] = [
  { id: "d1", time: "07:12", route: "Harbour", stop: "A", status: "On time" },
  { id: "d2", time: "07:20", route: "Old Town", stop: "B", status: "3 min late" },
  { id: "d3", time: "07:34", route: "Airport", stop: "A", status: "On time" },
  { id: "d4", time: "07:41", route: "Market", stop: "B", status: "On time" },
  { id: "d5", time: "07:55", route: "Harbour", stop: "A", status: "Cancelled" },
];

const BusBoard = React.forwardRef<HTMLDivElement, BusBoardProps>(
  ({ className, runs = DEFAULT_BUSES, title = "Departures", subtitle = "Bus", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const stops = React.useMemo(() => ["All", ...Array.from(new Set(runs.map((d) => d.stop)))], [runs]);
    const [stop, setStop] = React.useState("All");
    const rows = stop === "All" ? runs : runs.filter((d) => d.stop === stop);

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

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {stops.map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={stop === s}
              onClick={() => {
                setStop(s);
                onChange?.(s);
              }}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                stop === s ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s === "All" ? s : `Stop ${s}`}
              {stop === s && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <motion.ul
          key={stop}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {rows.map((d) => {
            const bad = d.status === "Cancelled";
            return (
              <li key={d.id} className="flex items-center gap-3 py-2.5">
                <span className="w-12 shrink-0 font-serif text-lg tabular-nums text-foreground">{d.time}</span>
                <span className="min-w-0 flex-1">
                  <span className={clsx("block truncate font-serif text-base", bad ? "text-muted-foreground line-through" : "text-foreground")}>{d.route}</span>
                  <span className={clsx("block text-[10px] uppercase tracking-[0.12em]", bad ? "text-destructive" : "text-muted-foreground")}>{d.status}</span>
                </span>
              </li>
            );
          })}
        </motion.ul>
      </div>
    );
  }
);
BusBoard.displayName = "BusBoard";

export { BusBoard };
export default BusBoard;
