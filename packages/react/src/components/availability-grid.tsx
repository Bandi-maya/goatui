"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { WEEKDAYS_MIN } from "../lib/date-shared";

export interface AvailabilityGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Hour labels for the rows, e.g. ["09:00", ...]. */
  hours?: string[];
  /** day index (0=Sun) -> set of hour labels marked available. */
  available?: Record<number, string[]>;
  defaultAvailable?: Record<number, string[]>;
  onChange?: (available: Record<number, string[]>) => void;
  /** First day of week column (0=Sun, 1=Mon). */
  weekStartsOn?: 0 | 1;
}

/** Recurring weekly availability editor: 7 day columns x hour rows, toggle cells. */
export const AvailabilityGrid = React.forwardRef<HTMLDivElement, AvailabilityGridProps>(function AvailabilityGrid(
  { className, hours = Array.from({ length: 10 }, (_, i) => `${String(i + 9).padStart(2, "0")}:00`), available, defaultAvailable = {}, onChange, weekStartsOn = 1, ...props }, ref
) {
  const [internal, setInternal] = React.useState(defaultAvailable);
  const sel = available ?? internal;
  const dayOrder = Array.from({ length: 7 }, (_, i) => (weekStartsOn + i) % 7);

  const toggle = (day: number, hour: string) => {
    const cur = sel[day] ?? [];
    const next = { ...sel, [day]: cur.includes(hour) ? cur.filter((h) => h !== hour) : [...cur, hour] };
    if (!available) setInternal(next);
    onChange?.(next);
  };

  return (
    <div ref={ref} className={cn("w-full overflow-x-auto", className)} {...props}>
      <table className="w-full min-w-xl border-collapse text-sm">
        <caption className="sr-only">Weekly availability</caption>
        <thead>
          <tr>
            <th scope="col" className="w-14 px-2 py-1" />
            {dayOrder.map((d) => (
              <th key={d} scope="col" className="px-1 py-1 text-center text-xs font-semibold text-muted-foreground">{WEEKDAYS_MIN[d]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((hour) => (
            <tr key={hour}>
              <th scope="row" className="px-2 py-0.5 text-right text-xs tabular-nums text-muted-foreground">{hour}</th>
              {dayOrder.map((d) => {
                const on = (sel[d] ?? []).includes(hour);
                return (
                  <td key={d} className="p-0.5">
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${WEEKDAYS_MIN[d]} ${hour} ${on ? "available" : "unavailable"}`}
                      onClick={() => toggle(d, hour)}
                      className={cn(
                        "h-8 w-full rounded transition-colors",
                        FOCUS_RING,
                        on ? "bg-primary hover:bg-primary/90" : "bg-muted hover:bg-muted/70"
                      )}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
