"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface TideEntry {
  time: string;
  kind: "High" | "Low";
  height: number;
}
export interface TideDay {
  label: string;
  tides: TideEntry[];
}

export interface TideTableProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: TideDay[];
  title?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: TideDay[] = [
  {
    label: "Sat 28",
    tides: [
      { time: "03:12", kind: "Low", height: 0.4 },
      { time: "09:25", kind: "High", height: 2.1 },
      { time: "15:48", kind: "Low", height: 0.5 },
      { time: "21:40", kind: "High", height: 2.3 },
    ],
  },
  {
    label: "Sun 29",
    tides: [
      { time: "04:01", kind: "Low", height: 0.3 },
      { time: "10:14", kind: "High", height: 2.2 },
      { time: "16:33", kind: "Low", height: 0.4 },
      { time: "22:26", kind: "High", height: 2.4 },
    ],
  },
  {
    label: "Mon 30",
    tides: [
      { time: "04:49", kind: "Low", height: 0.3 },
      { time: "11:02", kind: "High", height: 2.3 },
      { time: "17:18", kind: "Low", height: 0.3 },
      { time: "23:09", kind: "High", height: 2.5 },
    ],
  },
];

const TideTable = React.forwardRef<HTMLDivElement, TideTableProps>(
  ({ className, days = DEFAULT_DAYS, title = "Tides", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [i, setI] = React.useState(0);
    const day = days[i];
    const maxH = Math.max(...day.tides.map((t) => t.height));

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
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{day.label}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {[
              { icon: ArrowLeft01Icon, label: "Previous day", step: -1 },
              { icon: ArrowRight01Icon, label: "Next day", step: 1 },
            ].map((b) => {
              const next = i + b.step;
              const off = next < 0 || next >= days.length;
              return (
                <motion.button
                  key={b.label}
                  type="button"
                  aria-label={b.label}
                  disabled={off}
                  whileTap={reduceMotion || off ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => setI(next)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
                >
                  <HugeiconsIcon icon={b.icon} size={14} />
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.ul
          key={day.label}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="mt-1 divide-y divide-dashed divide-border"
        >
          {day.tides.map((t) => (
            <li key={t.time} className="py-2.5">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-base tabular-nums text-foreground">{t.time}</span>
                <span className="min-w-0 flex-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t.kind}</span>
                <span className="shrink-0 text-sm tabular-nums text-foreground">{t.height.toFixed(1)}m</span>
              </div>
              <span className="mt-1.5 block h-0.5 w-full bg-border">
                <span
                  className={clsx("block h-full", t.height === maxH ? "bg-primary" : "bg-foreground")}
                  style={{ width: `${(t.height / maxH) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    );
  }
);
TideTable.displayName = "TideTable";

export { TideTable };
export default TideTable;
