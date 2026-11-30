"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { WEEKDAYS_SHORT } from "../lib/date-shared";

export interface AvailabilityHeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  /** day index (0=Sun) -> hour (0-23) -> number of people free. */
  free?: Record<number, Record<number, number>>;
  /** Total team size, for intensity. Default 5. */
  teamSize?: number;
  /** Hour range shown. Default 8-18. */
  startHour?: number;
  endHour?: number;
  /** Day order, indexes into WEEKDAYS_MIN. Default Mon-Sun. */
  days?: number[];
}

const DEMO_FREE: Record<number, Record<number, number>> = {
  1: { 9: 2, 10: 4, 11: 5, 12: 1, 14: 5, 15: 4, 16: 3 },
  2: { 9: 3, 10: 5, 11: 4, 13: 2, 14: 4, 15: 5 },
  3: { 10: 3, 11: 4, 14: 5, 15: 5, 16: 4 },
  4: { 9: 4, 10: 5, 11: 5, 12: 2, 14: 3, 15: 4, 17: 2 },
  5: { 9: 2, 10: 4, 11: 5, 14: 4, 15: 3 },
};

const LEVEL_CLS = ["bg-muted", "bg-primary/20", "bg-primary/40", "bg-primary/60", "bg-primary/80", "bg-primary"];

/** Team availability heatmap by hour: cell intensity shows how many people are free. */
export const AvailabilityHeatmap = React.forwardRef<HTMLDivElement, AvailabilityHeatmapProps>(function AvailabilityHeatmap(
  { className, free = DEMO_FREE, teamSize = 5, startHour = 8, endHour = 18, days = [1, 2, 3, 4, 5, 6, 0], ...props }, ref
) {
  const hours: number[] = [];
  for (let h = startHour; h <= endHour; h++) hours.push(h);
  const levelFor = (count: number) => Math.min(LEVEL_CLS.length - 1, Math.round((count / Math.max(1, teamSize)) * (LEVEL_CLS.length - 1)));
  return (
    <div ref={ref} className={cn("w-full overflow-x-auto", className)} {...props}>
      <table className="w-full min-w-lg border-collapse">
        <caption className="sr-only">Team availability by hour</caption>
        <thead>
          <tr>
            <th scope="col" className="w-12 px-1 py-1" />
            {days.map((d) => (
              <th key={d} scope="col" className="px-0.5 py-1 text-center text-[11px] font-semibold text-muted-foreground">
                {WEEKDAYS_SHORT[d]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((h) => (
            <tr key={h}>
              <th scope="row" className="px-1 py-0.5 text-right text-[11px] tabular-nums text-muted-foreground">
                {String(h).padStart(2, "0")}:00
              </th>
              {days.map((d) => {
                const count = free[d]?.[h] ?? 0;
                return (
                  <td key={d} className="p-0.5">
                    <div
                      role="img"
                      aria-label={`${WEEKDAYS_SHORT[d]} ${String(h).padStart(2, "0")}:00, ${count} of ${teamSize} free`}
                      className={cn("h-5 w-full rounded-sm", LEVEL_CLS[levelFor(count)])}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
        Less
        {LEVEL_CLS.map((c, i) => (
          <span key={i} aria-hidden="true" className={cn("size-2.5 rounded-sm", c)} />
        ))}
        More free
      </p>
    </div>
  );
});
