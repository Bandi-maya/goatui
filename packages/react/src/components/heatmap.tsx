import * as React from "react";
import { cn } from "../lib/utils";

export interface HeatmapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Rows of non-negative numbers; every row should have the same length. */
  data: readonly (readonly number[])[];
  rowLabels?: readonly string[];
  colLabels?: readonly string[];
  "aria-label": string;
}

const LEVELS = ["bg-muted", "bg-primary/20", "bg-primary/40", "bg-primary/70", "bg-primary"] as const;

/** Intensity grid; each cell is bucketed into five token-based levels. */
const Heatmap = React.forwardRef<HTMLDivElement, HeatmapProps>(({ data, rowLabels, colLabels, className, ...props }, ref) => {
  const max = Math.max(1, ...data.flat());
  const level = (v: number) => (v <= 0 ? 0 : Math.min(4, Math.ceil((v / max) * 4)));
  const cols = Math.max(0, ...data.map((r) => r.length));
  return (
    <div ref={ref} role="img" className={cn("inline-block text-[11px] text-muted-foreground", className)} {...props}>
      {colLabels && (
        <div className="mb-1 grid gap-1" style={{ gridTemplateColumns: `${rowLabels ? "2.5rem " : ""}repeat(${cols}, 1.25rem)` }}>
          {rowLabels && <span />}
          {colLabels.map((c) => (
            <span key={c} className="text-center">{c}</span>
          ))}
        </div>
      )}
      {data.map((row, ri) => (
        <div key={ri} className="mb-1 grid items-center gap-1" style={{ gridTemplateColumns: `${rowLabels ? "2.5rem " : ""}repeat(${cols}, 1.25rem)` }}>
          {rowLabels && <span className="truncate">{rowLabels[ri]}</span>}
          {row.map((v, ci) => (
            <span key={ci} data-level={level(v)} title={String(v)} className={cn("aspect-square rounded-[4px]", LEVELS[level(v)])} />
          ))}
        </div>
      ))}
    </div>
  );
});
Heatmap.displayName = "Heatmap";

export { Heatmap };
