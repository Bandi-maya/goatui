"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface GanttTask {
  id: string | number;
  name: string;
  start: number; // day index from window start
  length: number; // days
  color?: "blue" | "emerald" | "amber" | "rose";
  progress?: number; // 0..1
}

export interface GanttChartProps extends React.HTMLAttributes<HTMLDivElement> {
  tasks?: GanttTask[];
  days?: string[]; // column labels
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const BAR: Record<string, string> = {
  blue: "bg-primary/90",
  emerald: "bg-emerald-500/90",
  amber: "bg-amber-500/90",
  rose: "bg-rose-500/90",
};

const MOBILE_COLS = 3; // day window below sm; the full timeline shows from sm up

function defaultTasks(): GanttTask[] {
  return [
    { id: 1, name: "Harvest", start: 0, length: 2, color: "blue", progress: 1 },
    { id: 2, name: "Build", start: 1, length: 3, color: "emerald", progress: 0.7 },
    { id: 3, name: "QA pass", start: 3, length: 2, color: "amber", progress: 0.4 },
    { id: 4, name: "Ship", start: 5, length: 2, color: "rose", progress: 0 },
  ];
}

const GanttChart = React.forwardRef<HTMLDivElement, GanttChartProps>(
  (
    {
      className,
      tasks = defaultTasks(),
      days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      title = "Week plan",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const cols = days.length;
    const maxWindow = Math.max(0, cols - MOBILE_COLS);
    const [dayWindow, setDayWindow] = React.useState(0);
    const clampWindow = (w: number) => Math.max(0, Math.min(maxWindow, w));

    const windowLabel =
      cols > MOBILE_COLS
        ? `${days[dayWindow]} - ${days[dayWindow + MOBILE_COLS - 1]}`
        : null;

    const renderTimeline = (windowStart: number, count: number, key: string) => {
      const visible = days.slice(windowStart, windowStart + count);
      return (
        <div key={key}>
          {/* Day header */}
          <div className="mb-1.5 flex">
            <div className="w-[64px] sm:w-[120px] shrink-0" />
            <div className="grid flex-1" style={{ gridTemplateColumns: `repeat(${count}, minmax(0,1fr))` }}>
              {visible.map((d, i) => (
                <div
                  key={`${d}-${i}`}
                  className="text-center text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {d}
                </div>
              ))}
            </div>
          </div>
          <ul className="space-y-1.5">
            {tasks.map((task, row) => {
              const relStart = Math.max(task.start, windowStart);
              const relEnd = Math.min(task.start + task.length, windowStart + count);
              const inWindow = relEnd > relStart;
              return (
                <motion.li
                  key={`${key}-${task.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15, ease: EASE_OUT, delay: reduceMotion ? 0 : row * 0.04 }}
                  className="flex items-center"
                >
                  <span className="w-[64px] sm:w-[120px] shrink-0 truncate pr-2 font-serif text-xs sm:text-sm text-foreground">
                    {task.name}
                  </span>
                  <span
                    className="relative grid h-6 sm:h-7 flex-1 border-y border-border"
                    style={{ gridTemplateColumns: `repeat(${count}, minmax(0,1fr))` }}
                  >
                    {/* Day separators */}
                    {visible.map((_, i) => (
                      <span key={i} className="border-l border-border/50 first:border-0" />
                    ))}
                    {inWindow && (
                      <motion.span
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.25, ease: EASE_OUT, delay: reduceMotion ? 0 : 0.1 + row * 0.04 }}
                        style={{
                          gridColumn: `${relStart - windowStart + 1} / span ${relEnd - relStart}`,
                          transformOrigin: "left",
                        }}
                        className={clsx(
                          "relative m-[3px] overflow-hidden rounded-sm border border-foreground bg-card"
                        )}
                      >
                        {typeof task.progress === "number" && task.progress > 0 && (
                          <span
                            className="absolute inset-y-0 left-0 bg-foreground"
                            style={{ width: `${Math.round(task.progress * 100)}%` }}
                          />
                        )}
                      </motion.span>
                    )}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      );
    };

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
        <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            {windowLabel && (
              <p className="mt-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground sm:hidden">
                {windowLabel}
              </p>
            )}
          </div>
          {cols > MOBILE_COLS && (
            <div className="flex shrink-0 overflow-hidden rounded-md border border-border sm:hidden">
              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => setDayWindow((w) => clampWindow(w - MOBILE_COLS))}
                disabled={dayWindow === 0}
                aria-label="Earlier days"
                className="flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
              </motion.button>
              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => setDayWindow((w) => clampWindow(w + MOBILE_COLS))}
                disabled={dayWindow === maxWindow}
                aria-label="Later days"
                className="flex h-7 w-7 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
              </motion.button>
            </div>
          )}
        </div>

        {/* 4-day window below sm, full timeline from sm up */}
        {cols > MOBILE_COLS && <div className="sm:hidden">{renderTimeline(dayWindow, MOBILE_COLS, "mobile")}</div>}
        <div className={clsx(cols > MOBILE_COLS && "hidden sm:block")}>
          {renderTimeline(0, cols, "desktop")}
        </div>

        <div className="mt-2 flex items-center gap-3 text-[10px] sm:text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-3 rounded-sm border border-foreground" /> Planned
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-3 rounded-sm bg-foreground" /> Done
          </span>
        </div>
      </div>
    );
  }
);
GanttChart.displayName = "GanttChart";

export default GanttChart;
