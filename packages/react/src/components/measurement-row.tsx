"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeasurementRowProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: number;
  unit: string;
  /** Previous value for the change. */
  previous?: number;
  /** Target value. */
  target?: number;
  /** Whether a lower number is the goal, as with weight loss. */
  lowerIsBetter?: boolean;
  /** Recent values, oldest first, drawn as a small line. */
  history?: readonly number[];
}

/** One body measurement with the change since last time, distance to target and a tiny history line. The change says better or worse in words. */
const MeasurementRow = React.forwardRef<HTMLDivElement, MeasurementRowProps>(({ label, value, unit, previous, target, lowerIsBetter = false, history, className, ...props }, ref) => {
  const d = previous != null ? Math.round((value - previous) * 10) / 10 : null;
  const good = d == null || d === 0 ? null : lowerIsBetter ? d < 0 : d > 0;
  const pts = history && history.length > 1 ? (() => { const mn = Math.min(...history), mx = Math.max(...history), r = mx - mn || 1; return history.map((h, i) => `${(i / (history.length - 1)) * 60},${18 - ((h - mn) / r) * 16}`).join(" "); })() : null;
  return (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="min-w-0 flex-1"><p className="text-sm text-muted-foreground">{label}</p><p className="text-lg font-semibold tabular-nums text-foreground">{value} <span className="text-sm font-normal text-muted-foreground">{unit}</span></p></div>
      {pts && <svg aria-hidden viewBox="0 0 60 20" className="h-6 w-16 text-foreground"><polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>}
      <div className="w-24 text-right text-xs tabular-nums">
        {d != null && <p className="text-foreground">{d > 0 ? "+" : ""}{d} {unit}{good === null ? "" : good ? " (better)" : " (worse)"}</p>}
        {target != null && <p className="text-muted-foreground">{Math.abs(Math.round((value - target) * 10) / 10)} {unit} to target</p>}
      </div>
    </div>
  );
});
MeasurementRow.displayName = "MeasurementRow";

export { MeasurementRow };
