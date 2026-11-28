"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface StatRow {
  id: string | number;
  label: string;
  /** value per period key */
  values: Record<string, string>;
  /** signed percent change per period key */
  deltas: Record<string, number>;
  /** 0-100 bar fill per period key */
  bars: Record<string, number>;
}

export interface StatTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: StatRow[];
  periods?: string[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel, honor reduced motion.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const SWAP = { duration: 0.15, ease: EASE_OUT };

function defaultRows(): StatRow[] {
  return [
    { id: 1, label: "Copies", values: { "7d": "1,284", "30d": "5,102" }, deltas: { "7d": 12.4, "30d": 8.1 }, bars: { "7d": 64, "30d": 78 } },
    { id: 2, label: "Installs", values: { "7d": "312", "30d": "1,208" }, deltas: { "7d": 4.2, "30d": 15.6 }, bars: { "7d": 31, "30d": 46 } },
    { id: 3, label: "Views", values: { "7d": "8,940", "30d": "31,755" }, deltas: { "7d": -2.8, "30d": 6.3 }, bars: { "7d": 88, "30d": 95 } },
    { id: 4, label: "Stars", values: { "7d": "96", "30d": "341" }, deltas: { "7d": 21.0, "30d": 18.9 }, bars: { "7d": 22, "30d": 34 } },
  ];
}

const StatTable = React.forwardRef<HTMLDivElement, StatTableProps>(
  ({ className, rows = defaultRows(), periods = ["7d", "30d"], title = "Registry stats", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [period, setPeriod] = React.useState(periods[0]);

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="min-w-0 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <div className="flex shrink-0 gap-1">
            {periods.map((p) => {
              const active = p === period;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  aria-pressed={active}
                  className={clsx(
                    "rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="divide-y divide-border">
          {rows.map((row) => {
            const delta = row.deltas[period] ?? 0;
            const up = delta >= 0;
            const bar = row.bars[period] ?? 0;
            return (
              <li key={row.id} className="flex items-center gap-2 py-2 first:pt-0 last:pb-0">
                <span className="w-14 sm:w-20 shrink-0 text-[11px] sm:text-xs font-semibold text-muted-foreground">
                  {row.label}
                </span>
                {/* Mini bar: hidden at 360 so numbers keep their room */}
                <span className="hidden h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted sm:block">
                  <motion.span
                    className="block h-full rounded-full bg-primary/70"
                    initial={false}
                    animate={{ width: `${bar}%` }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT }}
                  />
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={period}
                    initial={reduceMotion ? false : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                    transition={SWAP}
                    className="ml-auto shrink-0 text-xs sm:text-sm font-bold text-foreground tabular-nums"
                  >
                    {row.values[period]}
                  </motion.span>
                </AnimatePresence>
                <span
                  className={clsx(
                    "flex w-12 sm:w-14 shrink-0 items-center justify-end gap-0.5 text-[10px] sm:text-[11px] font-bold tabular-nums",
                    up ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <HugeiconsIcon icon={up ? ArrowUp01Icon : ArrowDown01Icon} className="h-3 w-3" />
                  {Math.abs(delta).toFixed(1)}%
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
StatTable.displayName = "StatTable";

export default StatTable;
