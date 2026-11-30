"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ContributionHeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Counts per day, oldest first. Filled column by column, seven days per column. */
  values: readonly number[];
  /** Label for the unit, used in the cell names, for example "commits". */
  unit?: string;
  /** Date of the first value as ISO yyyy-mm-dd, used for the cell names. */
  startDate?: string;
  onCellSelect?: (index: number, value: number) => void;
}

const SHADE = ["bg-muted", "bg-primary/25", "bg-primary/50", "bg-primary/75", "bg-primary"];

/** Seven-row activity grid, one column per week. Shade steps by quartile of the busiest day. Cells are focusable. */
const ContributionHeatmap = React.forwardRef<HTMLDivElement, ContributionHeatmapProps>(({ values, unit = "events", startDate, onCellSelect, className, ...props }, ref) => {
  const max = Math.max(1, ...values);
  const level = (n: number) => (n <= 0 ? 0 : Math.min(4, Math.ceil((n / max) * 4)));
  const [sel, setSel] = React.useState<number | null>(null);
  const label = (i: number) => {
    if (!startDate) return `Day ${i + 1}`;
    const d = new Date(`${startDate}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + i);
    return d.toISOString().slice(0, 10);
  };
  const weeks = Math.ceil(values.length / 7);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="overflow-x-auto">
        <div role="grid" aria-label="Activity" className="grid w-max grid-flow-col gap-1" style={{ gridTemplateRows: "repeat(7, 1rem)", gridTemplateColumns: `repeat(${weeks}, 1rem)` }}>
          {values.map((n, i) => (
            <button key={i} type="button" role="gridcell" aria-label={`${label(i)}: ${n} ${unit}`} aria-pressed={sel === i} onClick={() => { setSel(i); onCellSelect?.(i, n); }} className={cn("h-4 w-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", SHADE[level(n)], sel === i && "ring-2 ring-foreground")} />
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <span aria-live="polite">{sel == null ? `${values.reduce((a, b) => a + b, 0)} ${unit} in total` : `${label(sel)}: ${values[sel]} ${unit}`}</span>
        <span className="flex items-center gap-1">Less {SHADE.map((s, i) => <span key={i} aria-hidden className={cn("h-3 w-3 rounded-sm", s)} />)} More</span>
      </div>
    </div>
  );
});
ContributionHeatmap.displayName = "ContributionHeatmap";

export { ContributionHeatmap };
