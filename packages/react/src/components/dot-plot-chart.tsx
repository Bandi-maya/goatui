"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DotPlotRow {
  label: string;
  values: number[];
}

const DEFAULT_ROWS: DotPlotRow[] = [
  { label: "Search", values: [12, 34, 58, 41] },
  { label: "Social", values: [22, 18, 31, 27] },
  { label: "Email", values: [8, 15, 11, 19] },
  { label: "Direct", values: [30, 26, 44, 52] },
];
const DEFAULT_COLS = ["Q1", "Q2", "Q3", "Q4"];

export interface DotPlotChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  rows?: DotPlotRow[];
  cols?: string[];
  /** Value that maps to the largest dot; defaults to the data maximum. */
  max?: number;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Grid of value-sized dots; tap a dot for its value. */
const DotPlotChart = React.forwardRef<HTMLDivElement, DotPlotChartProps>(
  ({ rows = DEFAULT_ROWS, cols = DEFAULT_COLS, max, formatValue = (v) => `${v}%`, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<{ r: number; c: number } | null>(null);
    const ceiling = max ?? Math.max(...rows.flatMap((r) => r.values));
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div
          className="grid items-center gap-1"
          style={{ gridTemplateColumns: `minmax(3.5rem,auto) repeat(${cols.length}, 1fr)` }}
          role="grid"
        >
          <span />
          {cols.map((c) => (
            <span key={c} className="text-center font-semibold text-muted-foreground">{c}</span>
          ))}
          {rows.map((row, r) => (
            <React.Fragment key={row.label}>
              <span className="pr-2 text-right text-muted-foreground">{row.label}</span>
              {row.values.map((v, c) => {
                const on = sel?.r === r && sel?.c === c;
                return (
                  <button
                    key={c}
                    type="button"
                    role="gridcell"
                    aria-pressed={on}
                    aria-label={`${row.label} ${cols[c]}: ${formatValue(v)}`}
                    onClick={() => setSel(on ? null : { r, c })}
                    className="flex h-9 items-center justify-center"
                  >
                    <span
                      className={cn(
                        "rounded-full bg-primary transition-[transform,box-shadow] duration-150 ease-out-strong motion-reduce:transition-none",
                        on ? "scale-110 shadow-md ring-2 ring-ring" : "opacity-80 hover:opacity-100"
                      )}
                      style={{ width: 10 + (v / ceiling) * 22, height: 10 + (v / ceiling) * 22 }}
                    />
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel ? `${rows[sel.r].label} in ${cols[sel.c]}: ${formatValue(rows[sel.r].values[sel.c])}` : "Tap a dot for its value."}
        </p>
      </div>
    );
  }
);
DotPlotChart.displayName = "DotPlotChart";

export { DotPlotChart };
