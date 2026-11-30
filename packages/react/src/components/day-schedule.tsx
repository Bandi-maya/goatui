"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import type { PlannerEvent } from "./week-planner";

export interface DayScheduleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  startHour?: number;
  endHour?: number;
  events?: Omit<PlannerEvent, "dayIso">[];
  onSelectEvent?: (id: string) => void;
  /** Minutes from startHour for the "now" marker; omit to hide. */
  nowMinutes?: number;
}

const TONE: Record<string, string> = {
  primary: "border-primary/40 bg-primary/10 text-foreground",
  success: "border-success/40 bg-success/10 text-foreground",
  warning: "border-warning/40 bg-warning/10 text-foreground",
};

/** Single-day schedule rail with positioned event blocks and an optional now-line. */
export const DaySchedule = React.forwardRef<HTMLDivElement, DayScheduleProps>(function DaySchedule(
  { className, title, startHour = 8, endHour = 18, events = [], onSelectEvent, nowMinutes, ...props }, ref
) {
  const totalMinutes = (endHour - startHour) * 60;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {title && <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>}
      <div className="relative flex">
        <div>
          {hours.map((h) => (
            <div key={h} className="h-14 pe-3 text-right text-xs tabular-nums leading-none text-muted-foreground" style={{ transform: "translateY(-6px)" }}>
              {String(h).padStart(2, "0")}:00
            </div>
          ))}
        </div>
        <div className="relative flex-1 border-s border-border">
          {hours.slice(0, -1).map((h) => (
            <div key={h} className="h-14 border-b border-border/60" />
          ))}
          {nowMinutes != null && nowMinutes >= 0 && nowMinutes <= totalMinutes && (
            <div aria-hidden className="absolute inset-x-0 flex items-center" style={{ top: `${(nowMinutes / totalMinutes) * 100}%` }}>
              <span className="-ms-1 size-2 rounded-full bg-destructive" />
              <span className="h-0.5 flex-1 bg-destructive/60" />
            </div>
          )}
          {events.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => onSelectEvent?.(e.id)}
              className={cn("absolute inset-x-2 overflow-hidden rounded-md border px-2 py-1 text-left text-xs font-medium", FOCUS_RING, TONE[e.tone ?? "primary"])}
              style={{ top: `${(e.startMinutes / totalMinutes) * 100}%`, height: `${(e.durationMinutes / totalMinutes) * 100}%` }}
            >
              <span className="block truncate">{e.title}</span>
              <span className="block tabular-nums text-muted-foreground">{e.durationMinutes} min</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});
