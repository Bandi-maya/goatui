"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TONE_BG_MAP, type StatusTone } from "../lib/table-shared";

export interface GanttBar {
  name: string;
  /** Start day, 0-based. */
  start: number;
  /** Length in days. */
  len: number;
  tone?: StatusTone;
}

export interface GanttScheduleTableProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: number;
  rows?: GanttBar[];
  dayLabel?: (index: number) => string;
  barLabel?: (row: GanttBar) => string;
}

const DEMO_ROWS: GanttBar[] = [
  { name: "Tokens v2", start: 0, len: 4, tone: "success" },
  { name: "Button family", start: 2, len: 5, tone: "success" },
  { name: "Card family", start: 5, len: 5, tone: "accent" },
  { name: "Table family", start: 8, len: 4, tone: "accent" },
  { name: "Site launch", start: 11, len: 3, tone: "muted" },
];

/** Gantt schedule: bars spanning day columns inside a table. */
const GanttScheduleTable = React.forwardRef<HTMLDivElement, GanttScheduleTableProps>(
  ({ days = 14, rows = DEMO_ROWS, dayLabel = (i) => `D${i + 1}`, barLabel = (r) => `${r.name}: D${r.start + 1}-D${r.start + r.len}`, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[12px]">
        <thead>
          <tr className="border-b border-border text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <th className="px-3 py-2">Workstream</th>
            {Array.from({ length: days }, (_, i) => (
              <th key={i} className="px-0.5 py-2 text-center tabular-nums">{dayLabel(i)}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-foreground">{r.name}</td>
              <td colSpan={days} className="px-1 py-2.5">
                <div className="relative h-4 w-full rounded bg-muted/60">
                  <span
                    title={barLabel(r)}
                    className={cn("absolute top-0.5 h-3 rounded-full", TONE_BG_MAP[r.tone ?? "accent"])}
                    style={{ left: `${(r.start / days) * 100}%`, width: `${(r.len / days) * 100}%`, background: undefined }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
GanttScheduleTable.displayName = "GanttScheduleTable";

export { GanttScheduleTable };
