"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeatmapActivityTableProps extends React.HTMLAttributes<HTMLDivElement> {
  /** weeks x days matrix of levels 0-4. */
  levels?: number[][];
  days?: string[];
  weekLabel?: (weekIndex: number) => string;
  /** Label for a cell tooltip, given the level. */
  cellLabel?: (level: number, week: number, day: number) => string;
}

const HEAT_LEVELS = ["bg-muted", "bg-success/25", "bg-success/45", "bg-success/70", "bg-success"];

const demoLevels = (weeks: number, days: number) =>
  Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const v = (w * 7 + d * 13 + 5) % 9;
      return v > 5 ? 0 : v % 5;
    })
  );

/** Contribution-graph heatmap rendered as a table, success-toned cells. */
const HeatmapActivityTable = React.forwardRef<HTMLDivElement, HeatmapActivityTableProps>(
  (
    {
      levels = demoLevels(16, 7),
      days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      weekLabel = (w) => (w % 4 === 0 ? `W${w + 1}` : ""),
      cellLabel = (lvl) => `${lvl * 3} commits`,
      className,
      ...props
    },
    ref
  ) => {
    const weeks = levels.length;
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card p-3", className)} {...props}>
        <table aria-label="Activity heatmap" className="border-collapse">
          <thead>
            <tr>
              <th />
              {Array.from({ length: weeks }, (_, w) => (
                <th key={w} className="px-0.5 pb-1 text-left text-[10px] font-medium tabular-nums text-muted-foreground">{weekLabel(w)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, d) => (
              <tr key={day}>
                <th className="pr-1.5 text-right text-[10px] font-medium text-muted-foreground">{d % 2 === 0 ? day : ""}</th>
                {Array.from({ length: weeks }, (_, w) => {
                  const lvl = Math.max(0, Math.min(4, levels[w]?.[d] ?? 0));
                  return (
                    <td key={w} className="p-0.5">
                      <span title={cellLabel(lvl, w, d)} className={cn("block size-3 rounded-[3px]", HEAT_LEVELS[lvl])} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
          <span>Less</span>
          {HEAT_LEVELS.map((cls, l) => (
            <span key={l} aria-hidden className={cn("inline-block size-3 rounded-[3px]", cls)} />
          ))}
          <span>More</span>
        </div>
      </div>
    );
  }
);
HeatmapActivityTable.displayName = "HeatmapActivityTable";

export { HeatmapActivityTable };
