import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg, toneCycle, toneStroke, type ChartTone } from "./chart-utils";

export interface DonutSlice {
  label: string;
  value: number;
  tone?: ChartTone;
}

export interface DonutChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: readonly DonutSlice[];
  size?: number;
  thickness?: number;
  /** Content in the middle, e.g. the total. Defaults to the sum. */
  center?: React.ReactNode;
  showLegend?: boolean;
  "aria-label": string;
}

/** Donut chart with an optional legend. Slices are stroke arcs, so it needs no extra deps. */
const DonutChart = React.forwardRef<HTMLDivElement, DonutChartProps>(
  ({ data, size = 140, thickness = 16, center, showLegend = true, className, ...props }, ref) => {
    const total = data.reduce((s, d) => s + Math.max(0, d.value), 0);
    const r = (size - thickness) / 2;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const slices = data.map((d, i) => {
      const len = total === 0 ? 0 : (Math.max(0, d.value) / total) * c;
      const s = { ...d, tone: d.tone ?? toneCycle[i % toneCycle.length], len, offset };
      offset += len;
      return s;
    });
    return (
      <div ref={ref} role="img" className={cn("flex flex-wrap items-center gap-4", className)} {...props}>
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={thickness} className="stroke-muted" />
            {slices.map((s) => (
              <circle
                key={s.label}
                data-slice={s.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                strokeWidth={thickness}
                strokeDasharray={`${s.len} ${c - s.len}`}
                strokeDashoffset={-s.offset}
                className={toneStroke[s.tone]}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold tabular-nums text-foreground">{center ?? total}</div>
        </div>
        {showLegend && (
          <ul className="space-y-1 text-xs">
            {slices.map((s) => (
              <li key={s.label} className="flex items-center gap-2">
                <span className={cn("size-2.5 rounded-full", toneBg[s.tone])} />
                <span className="text-muted-foreground">{s.label}</span>
                <span className="ml-auto pl-3 tabular-nums text-foreground">{s.value}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
DonutChart.displayName = "DonutChart";

export { DonutChart };
