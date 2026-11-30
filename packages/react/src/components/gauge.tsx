import * as React from "react";
import { cn } from "../lib/utils";
import { toneStroke, type ChartTone } from "./chart-utils";

export interface GaugeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value: number;
  min?: number;
  max?: number;
  tone?: ChartTone;
  label?: React.ReactNode;
  "aria-label": string;
}

/** Semicircle gauge exposed as role=meter. */
const Gauge = React.forwardRef<HTMLDivElement, GaugeProps>(
  ({ value, min = 0, max = 100, tone = "primary", label, className, "aria-label": ariaLabel, ...props }, ref) => {
    const t = max === min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
    const r = 50;
    const len = Math.PI * r;
    return (
      <div ref={ref} role="meter" aria-label={ariaLabel} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} className={cn("relative w-40", className)} {...props}>
        <svg viewBox="0 0 120 66" className="w-full">
          <path d="M10 60 A50 50 0 0 1 110 60" fill="none" strokeWidth={10} strokeLinecap="round" className="stroke-muted" />
          <path data-arc d="M10 60 A50 50 0 0 1 110 60" fill="none" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${len * t} ${len}`} className={cn(toneStroke[tone], "transition-[stroke-dasharray] duration-500 motion-reduce:transition-none")} />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center text-lg font-semibold tabular-nums text-foreground">{label ?? value}</div>
      </div>
    );
  }
);
Gauge.displayName = "Gauge";

export { Gauge };
