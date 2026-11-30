"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoadmapItem { id: string; label: string; /** Start column, 0-based. */ start: number; /** Number of columns it spans. */ span: number; /** 0 to 1. */ progress?: number }

export interface RoadmapLaneProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Column headings, such as months. */
  columns: string[];
  items: RoadmapItem[];
  /** Index of the current column. */
  current?: number;
}

/** A roadmap lane: column headings, a current-column marker, and bars placed on a grid. Overlapping items stack into rows automatically. */
const RoadmapLane = React.forwardRef<HTMLDivElement, RoadmapLaneProps>(({ columns, items, current, className, ...props }, ref) => {
  const rows: RoadmapItem[][] = [];
  [...items].sort((a, b) => a.start - b.start).forEach((it) => { const r = rows.find((row) => row.every((o) => it.start >= o.start + o.span || it.start + it.span <= o.start)); r ? r.push(it) : rows.push([it]); });
  const cols = { gridTemplateColumns: "repeat(" + columns.length + ", minmax(4.5rem, 1fr))" };
  return (
    <div ref={ref} className={cn("w-[36rem] max-w-full overflow-x-auto rounded-2xl border border-border bg-card", className)} {...props}>
      <div className="min-w-max">
        <div className="grid border-b border-border" style={cols}>{columns.map((c, i) => <div key={c} aria-current={i === current ? "date" : undefined} className={cn("px-3 py-2 text-xs font-medium", i === current ? "text-foreground" : "text-muted-foreground")}>{c}{i === current && <span aria-hidden className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary" />}</div>)}</div>
        <ul className="m-0 list-none p-2" aria-label="Roadmap items">
          {rows.map((row, ri) => (
            <li key={ri} className="relative grid h-11 items-center" style={cols}>
              {row.map((it) => (
                <div key={it.id} role="img" aria-label={it.label + (it.progress !== undefined ? ", " + Math.round(it.progress * 100) + " percent" : "")} className="relative mx-0.5 h-9 overflow-hidden rounded-full bg-muted" style={{ gridColumn: it.start + 1 + " / span " + it.span }}>
                  {it.progress !== undefined && <span aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-primary/25" style={{ width: it.progress * 100 + "%" }} />}
                  <span className="relative flex h-full items-center truncate px-3 text-xs font-medium text-foreground">{it.label}</span>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
RoadmapLane.displayName = "RoadmapLane";

export { RoadmapLane };
