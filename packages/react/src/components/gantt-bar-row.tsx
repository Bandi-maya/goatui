"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GanttBarRowProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  /** Start day index within the window. */
  start?: number;
  /** Length in days. */
  span?: number;
  /** Total days in the window. */
  windowDays?: number;
  /** 0-100. */
  progress?: number;
  tone?: "primary" | "success" | "warning" | "destructive";
  /** Preformatted date range, e.g. "3-9 Dec". */
  range?: string;
}

const TONE = { primary: "bg-primary/25", success: "bg-success/25", warning: "bg-warning/30", destructive: "bg-destructive/25" } as const;
const FILL = { primary: "bg-primary", success: "bg-success", warning: "bg-warning", destructive: "bg-destructive" } as const;

/** One simple gantt bar: label, positioned bar and progress fill. */
export const GanttBarRow = React.forwardRef<HTMLDivElement, GanttBarRowProps>(function GanttBarRow(
  { className, label = "Migration", start = 2, span = 6, windowDays = 14, progress = 60, tone = "primary", range = "3-9 Dec", ...props }, ref
) {
  const pct = Math.max(0, Math.min(100, progress));
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3", className)} {...props}>
      <span className="w-28 shrink-0 truncate text-xs font-medium text-foreground">{label}</span>
      <span
        role="img"
        aria-label={`${label}: ${range}, ${pct}% done`}
        className="relative h-5 min-w-0 flex-1 rounded-md bg-muted/50"
      >
        <span
          className={cn("absolute top-0 h-full overflow-hidden rounded-md", TONE[tone])}
          style={{ left: `${(start / windowDays) * 100}%`, width: `${(span / windowDays) * 100}%` }}
        >
          <span className={cn("block h-full rounded-md transition-[width] duration-200 ease-out motion-reduce:transition-none", FILL[tone])} style={{ width: `${pct}%` }} />
        </span>
      </span>
      <span className="w-16 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">{range}</span>
    </div>
  );
});
