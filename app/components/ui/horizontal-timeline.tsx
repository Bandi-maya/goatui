"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface TimelineStop {
  id: string | number;
  label: string;
  date: string;
  done?: boolean;
}

export interface HorizontalTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  stops?: TimelineStop[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

function defaultStops(): TimelineStop[] {
  return [
    { id: 1, label: "Kickoff", date: "Sep 1", done: true },
    { id: 2, label: "Design tokens", date: "Sep 18", done: true },
    { id: 3, label: "Alpha build", date: "Oct 9", done: true },
    { id: 4, label: "Beta", date: "Nov 6", done: false },
    { id: 5, label: "GA release", date: "Dec 4", done: false },
  ];
}

const HorizontalTimeline = React.forwardRef<HTMLDivElement, HorizontalTimelineProps>(
  ({ className, stops = defaultStops(), title = "Milestones", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [active, setActive] = React.useState<TimelineStop["id"]>(
      (stops.find((s) => !s.done) ?? stops[0]).id
    );
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const nudge = (dir: 1 | -1) => {
      scrollRef.current?.scrollBy({ left: dir * 140, behavior: reduceMotion ? "auto" : "smooth" });
    };

    const doneCount = stops.filter((s) => s.done).length;
    const pct = stops.length > 1 ? (doneCount / (stops.length - 1)) * 100 : 0;
    const activeStop = stops.find((s) => s.id === active);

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
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll timeline back"
              className="flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll timeline forward"
              className="flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="relative min-w-max px-1 pt-1">
            {/* Track */}
            <div className="absolute left-1 right-1 top-[13px] h-0.5 rounded-full bg-muted" />
            <motion.div
              className="absolute left-1 top-[13px] h-0.5 rounded-full bg-primary"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
            />
            <ol className="relative flex gap-6 sm:gap-10">
              {stops.map((stop) => {
                const isActive = stop.id === active;
                return (
                  <li key={stop.id}>
                    <button
                      type="button"
                      onClick={() => setActive(stop.id)}
                      aria-pressed={isActive}
                      className="group flex w-20 sm:w-24 flex-col items-center gap-1.5 outline-none"
                    >
                      <motion.span
                        whileTap={reduceMotion ? undefined : TAP}
                        className={clsx(
                          "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-150",
                          "group-focus-visible:ring-2 group-focus-visible:ring-ring",
                          stop.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : isActive
                              ? "border-primary bg-card"
                              : "border-border bg-card"
                        )}
                      >
                        {stop.done ? (
                          <HugeiconsIcon icon={Tick01Icon} size={11} strokeWidth={2.5} />
                        ) : (
                          <span
                            className={clsx(
                              "h-1.5 w-1.5 rounded-full",
                              isActive ? "bg-primary" : "bg-muted-foreground/40"
                            )}
                          />
                        )}
                      </motion.span>
                      <span
                        className={clsx(
                          "text-center text-[10px] sm:text-[11px] font-semibold leading-tight",
                          isActive ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {stop.label}
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-muted-foreground/70 tabular-nums">
                        {stop.date}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Active stop detail */}
        <div className="mt-2.5 rounded-lg border border-border bg-muted/30 px-2.5 py-2">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            {activeStop?.date}
          </span>
          <p className="text-xs sm:text-sm font-medium text-foreground">{activeStop?.label}</p>
        </div>
      </div>
    );
  }
);
HorizontalTimeline.displayName = "HorizontalTimeline";

export default HorizontalTimeline;
