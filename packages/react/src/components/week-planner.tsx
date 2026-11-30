"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { MONTHS_SHORT, WEEKDAYS_SHORT, iso } from "../lib/date-shared";

export interface PlannerEvent {
  id: string;
  /** ISO date (yyyy-mm-dd) this event belongs to. */
  dayIso: string;
  title: string;
  /** Minutes from startHour. */
  startMinutes: number;
  durationMinutes: number;
  tone?: "primary" | "success" | "warning";
}

export interface WeekPlannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The 7 dates shown, in order. */
  days?: Date[];
  startHour?: number;
  endHour?: number;
  events?: PlannerEvent[];
  onSelectEvent?: (id: string) => void;
  /** Click on an empty slot. */
  onCreateAt?: (dayIso: string, minutes: number) => void;
}

const TONE: Record<string, string> = {
  primary: "border-primary/40 bg-primary/10 text-foreground",
  success: "border-success/40 bg-success/10 text-foreground",
  warning: "border-warning/40 bg-warning/10 text-foreground",
};

/** Week planner: 7 day columns with time-positioned event blocks. */
export const WeekPlanner = React.forwardRef<HTMLDivElement, WeekPlannerProps>(function WeekPlanner(
  { className, days = [], startHour = 8, endHour = 18, events = [], onSelectEvent, onCreateAt, ...props }, ref
) {
  const totalMinutes = (endHour - startHour) * 60;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);

  return (
    <div ref={ref} className={cn("w-full overflow-x-auto", className)} {...props}>
      <div className="min-w-3xl">
        <div className="grid grid-cols-[3rem_repeat(7,1fr)] border-b border-border">
          <div />
          {days.map((d) => (
            <div key={iso(d)} className="px-1 py-2 text-center">
              <p className="text-xs text-muted-foreground">{WEEKDAYS_SHORT[d.getDay()]}</p>
              <p className="text-sm font-semibold tabular-nums text-foreground">{d.getDate()} {MONTHS_SHORT[d.getMonth()]}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[3rem_repeat(7,1fr)]">
          <div className="relative">
            {hours.map((h) => (
              <div key={h} className="h-12 pe-2 text-right text-[10px] tabular-nums leading-none text-muted-foreground" style={{ transform: "translateY(-4px)" }}>
                {String(h).padStart(2, "0")}:00
              </div>
            ))}
          </div>
          {days.map((d) => {
            const dayIso = iso(d);
            const dayEvents = events.filter((e) => e.dayIso === dayIso);
            return (
              <div key={dayIso} className="relative border-s border-border">
                {hours.slice(0, -1).map((h, i) => (
                  <button
                    key={h}
                    type="button"
                    aria-label={`Create event ${WEEKDAYS_SHORT[d.getDay()]} ${String(h).padStart(2, "0")}:00`}
                    onClick={() => onCreateAt?.(dayIso, i * 60)}
                    className="block h-12 w-full border-b border-border/60 transition-colors hover:bg-muted/40"
                  />
                ))}
                {dayEvents.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => onSelectEvent?.(e.id)}
                    className={cn("absolute inset-x-1 overflow-hidden rounded-md border px-1.5 py-1 text-left text-xs font-medium", FOCUS_RING, TONE[e.tone ?? "primary"])}
                    style={{ top: `${(e.startMinutes / totalMinutes) * 100}%`, height: `${(e.durationMinutes / totalMinutes) * 100}%` }}
                  >
                    <span className="block truncate">{e.title}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
