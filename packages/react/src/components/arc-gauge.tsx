import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, clamp, type GoatTone } from "../lib/gallery-utils";

export interface GaugeThreshold {
  /** Value up to which this tone applies. */
  to: number;
  tone: GoatTone;
}

export interface ArcGaugeProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  min?: number;
  max?: number;
  /** Tone steps by value, lowest first. The first step whose "to" is at or above the value wins. */
  thresholds?: GaugeThreshold[];
  label?: string;
  /** Text in the middle. Defaults to the value. */
  valueText?: string;
  size?: number;
}

/** Half-circle gauge. The arc fills from left to right and changes tone by threshold. */
const ArcGauge = React.forwardRef<HTMLDivElement, ArcGaugeProps>(
  ({ value, min = 0, max = 100, thresholds, label, valueText, size = 180, className, ...props }, ref) => {
    const r = 40;
    const frac = clamp((value - min) / (max - min || 1), 0, 1);
    const len = Math.PI * r;
    const t = thresholds?.find((s) => value <= s.to)?.tone ?? thresholds?.[thresholds.length - 1]?.tone ?? "primary";
    const d = `M 10 50 A ${r} ${r} 0 0 1 90 50`;
    return (
      <div ref={ref} role="meter" aria-label={label ?? "Gauge"} aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} aria-valuetext={valueText} className={cn("relative inline-block", className)} style={{ width: size }} {...props}>
        <svg viewBox="0 0 100 56" aria-hidden className="block w-full">
          <path d={d} fill="none" stroke={toneColor("muted-foreground", 0.2)} strokeWidth={9} strokeLinecap="round" />
          <path data-arc d={d} fill="none" stroke={toneColor(t)} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${len * frac} ${len}`} className="transition-[stroke-dasharray] duration-500 motion-reduce:transition-none" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center leading-tight">
          <div className="text-2xl font-semibold text-foreground">{valueText ?? value}</div>
          {label ? <div className="text-xs text-muted-foreground">{label}</div> : null}
        </div>
      </div>
    );
  }
);
ArcGauge.displayName = "ArcGauge";
export { ArcGauge };
