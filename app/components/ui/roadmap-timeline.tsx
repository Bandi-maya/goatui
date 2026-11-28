"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, Clock01Icon } from "@hugeicons/core-free-icons";

export interface RoadmapPhase {
  id: string | number;
  quarter: string;
  title: string;
  items: string[];
  status: "done" | "current" | "upcoming";
}

export interface RoadmapTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  phases?: RoadmapPhase[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ROW = { duration: 0.18, ease: EASE_OUT };

function defaultPhases(): RoadmapPhase[] {
  return [
    { id: 1, quarter: "Q3", title: "Foundation", status: "done", items: ["Theme tokens", "Core primitives"] },
    { id: 2, quarter: "Q4", title: "Data display", status: "current", items: ["Tables", "Calendars", "Timelines"] },
    { id: 3, quarter: "Q1", title: "Overlays", status: "upcoming", items: ["Command menu", "Sheets"] },
    { id: 4, quarter: "Q2", title: "Ecosystem", status: "upcoming", items: ["Figma kit", "Docs search"] },
  ];
}

const STATUS_META: Record<RoadmapPhase["status"], { label: string; chip: string; dot: string }> = {
  done: { label: "Done", chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  current: { label: "Now", chip: "bg-primary/10 text-primary", dot: "bg-primary" },
  upcoming: { label: "Next", chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground/40" },
};

const RoadmapTimeline = React.forwardRef<HTMLDivElement, RoadmapTimelineProps>(
  ({ className, phases = defaultPhases(), title = "Roadmap", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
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
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <ol className="relative space-y-3 sm:space-y-4 border-l-2 border-border pl-3.5 sm:pl-5">
          {phases.map((phase, i) => {
            const meta = STATUS_META[phase.status];
            return (
              <motion.li
                key={phase.id}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...ROW, delay: reduceMotion ? 0 : i * 0.05 }}
                className="relative"
              >
                {/* Node on the spine */}
                <span
                  className={clsx(
                    "absolute -left-[21px] sm:-left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-card",
                    meta.dot
                  )}
                >
                  {phase.status === "done" && (
                    <HugeiconsIcon icon={Tick01Icon} size={9} strokeWidth={3} className="text-white" />
                  )}
                  {phase.status === "current" && (
                    <HugeiconsIcon icon={Clock01Icon} size={9} strokeWidth={3} className="text-white" />
                  )}
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-muted-foreground tabular-nums">
                    {phase.quarter}
                  </span>
                  <span className={clsx("rounded-full px-1.5 py-px text-[9px] sm:text-[10px] font-bold", meta.chip)}>
                    {meta.label}
                  </span>
                </div>
                <p className="mt-0.5 text-xs sm:text-sm font-semibold text-foreground">{phase.title}</p>
                <ul className="mt-1 flex flex-wrap gap-1">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ol>
      </div>
    );
  }
);
RoadmapTimeline.displayName = "RoadmapTimeline";

export default RoadmapTimeline;
