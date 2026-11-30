"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { TpClock, TpDownload, TpIcon, TpTick, TpX } from "./timeline-shared";

export interface TimelineEvent {
  id: string | number;
  title: string;
  body?: string;
  time: string;
  kind?: "success" | "danger" | "pending" | "neutral";
}

export interface ActivityTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: TimelineEvent[];
  title?: string;
  /** Show kind filter chips above the list. Defaults to true. */
  filters?: boolean;
}

// Kowalski motion rules: fast ease-out, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ROW = { duration: 0.18, ease: EASE_OUT };

const KIND_STYLES: Record<string, { icon: TpIcon; ring: string; iconColor: string }> = {
  success: { icon: TpTick, ring: "border-emerald-500/40", iconColor: "text-emerald-600 dark:text-emerald-400" },
  danger: { icon: TpX, ring: "border-rose-500/40", iconColor: "text-rose-600 dark:text-rose-400" },
  pending: { icon: TpClock, ring: "border-amber-500/40", iconColor: "text-amber-600 dark:text-amber-400" },
  neutral: { icon: TpDownload, ring: "border-primary/30", iconColor: "text-primary" },
};

function defaultEvents(): TimelineEvent[] {
  return [
    { id: 1, title: "Batch 5 shipped", body: "Comparison + agenda landed", time: "09:12", kind: "success" },
    { id: 2, title: "QA pass", body: "360/768/1280 verified", time: "08:47", kind: "neutral" },
    { id: 3, title: "Deploy queued", body: "Waiting for registry build", time: "08:20", kind: "pending" },
    { id: 4, title: "Flaky test", body: "year-grid snapshot mismatch", time: "07:55", kind: "danger" },
    { id: 5, title: "Harvest started", body: "New reference sweep", time: "07:30", kind: "neutral" },
  ];
}

const ActivityTimeline = React.forwardRef<HTMLDivElement, ActivityTimelineProps>(
  ({ className, events = defaultEvents(), title = "Timeline", filters = true, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [kind, setKind] = React.useState<"all" | NonNullable<TimelineEvent["kind"]>>("all");
    const kinds = React.useMemo(
      () => Array.from(new Set(events.map((ev) => ev.kind ?? "neutral"))),
      [events]
    );
    const visible = kind === "all" ? events : events.filter((ev) => (ev.kind ?? "neutral") === kind);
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
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        {filters && kinds.length > 1 && (
          <div className="mb-2.5 flex flex-wrap gap-1" role="group" aria-label="Filter events">
            {(["all", ...kinds] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold capitalize transition-colors",
                  kind === k
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {k}
              </button>
            ))}
          </div>
        )}
        <ol className="relative space-y-3 before:absolute before:left-[11px] before:top-1.5 before:bottom-1.5 before:w-px before:bg-border">
          {visible.map((ev, i) => {
            const kind = KIND_STYLES[ev.kind ?? "neutral"];
            return (
              <motion.li
                key={ev.id}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...ROW, delay: reduceMotion ? 0 : i * 0.04 }}
                className="relative flex gap-2.5 sm:gap-3"
              >
                <span
                  className={cn(
                    "relative z-10 flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border-2 bg-card",
                    kind.ring
                  )}
                >
                  <kind.icon size={11} strokeWidth={2} className={kind.iconColor} />
                </span>
                <div className="min-w-0 flex-1 pb-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span className="text-xs sm:text-sm font-semibold leading-snug text-foreground">{ev.title}</span>
                    <span className="text-[10px] sm:text-[11px] text-muted-foreground tabular-nums">{ev.time}</span>
                  </div>
                  {ev.body && (
                    <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-muted-foreground">{ev.body}</p>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    );
  }
);
ActivityTimeline.displayName = "ActivityTimeline";

export default ActivityTimeline;
export { ActivityTimeline };
