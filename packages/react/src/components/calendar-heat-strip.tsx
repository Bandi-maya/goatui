"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CalendarHeatStripProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  /** One count per day, oldest first. */
  values: number[];
  /** ISO date (YYYY-MM-DD) of the first value. */
  startDate: string;
  /** Intensity steps, 2 to 6. */
  levels?: number;
  onSelect?: (date: string, value: number) => void;
}

const LEVEL = ["bg-muted", "bg-primary/25", "bg-primary/45", "bg-primary/70", "bg-primary", "bg-primary"];

function addDays(iso: string, n: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** GitHub-style strip: weeks as columns, weekdays as rows. Cells are buttons with date and count labels. */
export const CalendarHeatStrip = React.forwardRef<HTMLDivElement, CalendarHeatStripProps>(({ values, startDate, levels = 5, onSelect, className, label = "Activity calendar", ...props }, ref) => {
  const max = Math.max(1, ...values);
  const lead = new Date(startDate + "T00:00:00Z").getUTCDay();
  const cells: (number | null)[] = [...Array(lead).fill(null), ...values];
  const level = (v: number) => (v <= 0 ? 0 : Math.min(levels - 1, 1 + Math.floor((v / max) * (levels - 1) - 0.001)));
  return (
    <div ref={ref} role="group" aria-label={label} className={cn("box-border w-full max-w-full overflow-x-auto", className)} {...props}>
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1">
        {cells.map((v, i) => {
          if (v === null) return <span key={i} aria-hidden="true" className="h-3 w-3" />;
          const date = addDays(startDate, i - lead);
          return (
            <button key={i} type="button" aria-label={`${date}: ${v}`} title={`${date}: ${v}`} onClick={() => onSelect?.(date, v)} className={cn("h-3 w-3 appearance-none rounded-[3px] border-0 p-0 transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hover:scale-100", LEVEL[level(v)])} />
          );
        })}
      </div>
    </div>
  );
});
CalendarHeatStrip.displayName = "CalendarHeatStrip";
