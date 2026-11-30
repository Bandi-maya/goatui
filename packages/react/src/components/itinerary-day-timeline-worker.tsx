"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ItineraryItemWorker {
  id: string;
  time?: string;
  title: string;
  detail?: string;
  kind?: "flight" | "stay" | "activity" | "food" | "transfer";
}

export interface ItineraryDayWorker {
  /** e.g. "Day 1 · Mon 12 Dec". */
  label: string;
  items: ItineraryItemWorker[];
}

export interface ItineraryDayTimelinePropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  days?: ItineraryDayWorker[];
}

const KIND: Record<string, { icon: string; tone: string }> = {
  flight: { icon: "✈", tone: "bg-primary/10 text-primary" },
  stay: { icon: "⌂", tone: "bg-success/10 text-success" },
  activity: { icon: "★", tone: "bg-warning/10 text-warning" },
  food: { icon: "◍", tone: "bg-muted text-muted-foreground" },
  transfer: { icon: "→", tone: "bg-muted text-muted-foreground" },
};

/** Trip itinerary: day-by-day vertical timeline of flights, stays, activities and transfers. Distinct from the health ItineraryDayCard. */
export const ItineraryDayTimelineWorker = React.forwardRef<HTMLDivElement, ItineraryDayTimelinePropsWorker>(function ItineraryDayTimelineWorker(
  { className, title = "Itinerary", days = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-lg space-y-5", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {days.map((day) => (
        <section key={day.label}>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider tabular-nums text-muted-foreground">{day.label}</h4>
          <ol className="space-y-0">
            {day.items.map((item, i) => {
              const k = KIND[item.kind ?? "activity"];
              return (
                <li key={item.id} className="relative flex gap-3 pb-3 last:pb-0">
                  {i < day.items.length - 1 && <span aria-hidden className="absolute start-[13px] top-7 h-full w-0.5 bg-border" />}
                  <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs", k.tone)}>{k.icon}</span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-sm font-medium text-foreground break-words">
                      {item.time && <span className="me-2 tabular-nums text-muted-foreground">{item.time}</span>}
                      {item.title}
                    </p>
                    {item.detail && <p className="text-xs text-muted-foreground">{item.detail}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
});
