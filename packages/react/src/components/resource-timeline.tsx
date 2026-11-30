"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ResourceBooking {
  id: string;
  label: string;
  /** Minutes from startHour. */
  startMinutes: number;
  durationMinutes: number;
  tone?: "primary" | "success" | "warning";
}

export interface TimelineResource {
  id: string;
  name: string;
  meta?: string;
  bookings: ResourceBooking[];
}

export interface ResourceTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  resources?: TimelineResource[];
  startHour?: number;
  endHour?: number;
  onSelectBooking?: (resourceId: string, bookingId: string) => void;
}

const TONE: Record<string, string> = {
  primary: "bg-primary/80",
  success: "bg-success/80",
  warning: "bg-warning/80",
};

/** Resource timeline: one row per resource (rooms, people, machines) with time-positioned booking bars. */
export const ResourceTimeline = React.forwardRef<HTMLDivElement, ResourceTimelineProps>(function ResourceTimeline(
  { className, resources = [], startHour = 8, endHour = 20, onSelectBooking, ...props }, ref
) {
  const totalMinutes = (endHour - startHour) * 60;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);
  return (
    <div ref={ref} className={cn("w-full overflow-x-auto", className)} {...props}>
      <div className="min-w-3xl">
        <div className="grid grid-cols-[10rem_1fr] border-b border-border">
          <div />
          <div className="flex">
            {hours.map((h) => (
              <span key={h} className="flex-1 pb-1 text-left text-[10px] tabular-nums text-muted-foreground">{String(h).padStart(2, "0")}</span>
            ))}
          </div>
        </div>
        {resources.map((r) => (
          <div key={r.id} className="grid grid-cols-[10rem_1fr] items-center border-b border-border">
            <div className="py-2 pe-3">
              <p className="truncate text-sm font-medium text-foreground">{r.name}</p>
              {r.meta && <p className="truncate text-xs text-muted-foreground">{r.meta}</p>}
            </div>
            <div className="relative h-11">
              {hours.slice(0, -1).map((h) => (
                <span key={h} aria-hidden className="absolute inset-y-1 w-px bg-border/60" style={{ left: `${(((h - startHour) * 60) / totalMinutes) * 100}%` }} />
              ))}
              {r.bookings.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBooking?.(r.id, b.id)}
                  className={cn("absolute top-1/2 h-7 -translate-y-1/2 overflow-hidden rounded-md px-2 text-left text-xs font-medium text-primary-foreground", FOCUS_RING, TONE[b.tone ?? "primary"])}
                  style={{ left: `${(b.startMinutes / totalMinutes) * 100}%`, width: `${(b.durationMinutes / totalMinutes) * 100}%` }}
                >
                  <span className="block truncate leading-7">{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
