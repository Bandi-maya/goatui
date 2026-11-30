"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface ItineraryStop {
  id: string;
  time: string;
  title: string;
  place?: string;
  note?: string;
}

export interface ItineraryDayCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  day: string;
  date?: string;
  stops: readonly ItineraryStop[];
  /** Ids of stops marked done. */
  done?: readonly string[];
  defaultDone?: readonly string[];
  onDoneChange?: (ids: string[]) => void;
}

/** One day of a trip: a timeline of stops that can be ticked off. */
const ItineraryDayCard = React.forwardRef<HTMLDivElement, ItineraryDayCardProps>(({ day, date, stops, done, defaultDone = [], onDoneChange, className, ...props }, ref) => {
  const [ids, setIds] = useControllable<readonly string[]>(done, defaultDone, onDoneChange as ((v: readonly string[]) => void) | undefined);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-base">{day}</strong>
        <span className="text-xs text-muted-foreground">{date}{date ? " · " : ""}{ids.length} of {stops.length} done</span>
      </div>
      <ol className="mt-3 space-y-1">
        {stops.map((s) => {
          const on = ids.includes(s.id);
          return (
            <li key={s.id} className="flex items-start gap-3">
              <span className="w-12 shrink-0 pt-3 text-xs tabular-nums text-muted-foreground">{s.time}</span>
              <label className="flex min-h-11 flex-1 cursor-pointer items-start gap-2 py-2">
                <input type="checkbox" checked={on} onChange={() => toggle(s.id)} className={cn("mt-0.5 size-5 accent-primary", focusRing)} />
                <span className={cn("min-w-0", on && "text-muted-foreground line-through")}>
                  <span className="block text-sm font-medium">{s.title}</span>
                  {s.place ? <span className="block text-xs text-muted-foreground">{s.place}</span> : null}
                  {s.note ? <span className="block text-xs text-muted-foreground">{s.note}</span> : null}
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
ItineraryDayCard.displayName = "ItineraryDayCard";

export { ItineraryDayCard };
