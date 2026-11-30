import * as React from "react";
import { cn } from "../lib/utils";

export interface WaterfallStep {
  label: string;
  /** Change for a step, or the running total when total is set. */
  value: number;
  total?: boolean;
}

export interface WaterfallBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: WaterfallStep[];
  /** Plot height in px. */
  height?: number;
  formatValue?: (n: number) => string;
  label?: string;
}

/** Waterfall chart: rises in success, drops in destructive, totals in primary. Each step floats on the running total. */
const WaterfallBars = React.forwardRef<HTMLDivElement, WaterfallBarsProps>(
  ({ steps, height = 200, formatValue = (n) => String(n), label = "Waterfall", className, ...props }, ref) => {
    let run = 0;
    const rows = steps.map((s) => {
      const from = s.total ? 0 : run;
      const to = s.total ? s.value : run + s.value;
      run = to;
      return { s, lo: Math.min(from, to), hi: Math.max(from, to) };
    });
    const top = Math.max(0, ...rows.map((r) => r.hi));
    const bottom = Math.min(0, ...rows.map((r) => r.lo));
    const span = top - bottom || 1;
    const pos = (v: number) => ((top - v) / span) * 100;
    const kind = (s: WaterfallStep) => (s.total ? "total" : s.value >= 0 ? "up" : "down");
    return (
      <div ref={ref} role="img" aria-label={`${label}: ${rows.map((r) => `${r.s.label} ${r.s.total ? "total " : r.s.value >= 0 ? "plus " : "minus "}${formatValue(Math.abs(r.s.value))}`).join(", ")}`} className={cn("grid gap-1", className)} {...props}>
        <div className="flex gap-1.5" style={{ height }} aria-hidden>
          {rows.map((r, i) => (
            <div key={r.s.label + i} className="relative min-w-0 flex-1">
              <div
                data-step={kind(r.s)}
                className={cn("absolute inset-x-0 rounded-sm", kind(r.s) === "total" ? "bg-primary" : kind(r.s) === "up" ? "bg-success" : "bg-destructive")}
                style={{ top: `${pos(r.hi)}%`, height: `${Math.max(0.8, ((r.hi - r.lo) / span) * 100)}%` }}
              />
              <span className="absolute inset-x-0 -translate-y-full truncate text-center text-[10px] text-muted-foreground" style={{ top: `${pos(r.hi)}%` }}>{r.s.total ? "" : r.s.value >= 0 ? "+" : "-"}{formatValue(Math.abs(r.s.value))}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5 text-center text-[11px] text-muted-foreground" aria-hidden>
          {rows.map((r, i) => <span key={r.s.label + i} className="min-w-0 flex-1 truncate">{r.s.label}</span>)}
        </div>
      </div>
    );
  }
);
WaterfallBars.displayName = "WaterfallBars";
export { WaterfallBars };
