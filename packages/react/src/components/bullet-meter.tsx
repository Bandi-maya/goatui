import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, clamp, type GoatTone } from "../lib/gallery-utils";

export interface BulletRange {
  /** Upper end of the band. */
  to: number;
  tone?: GoatTone;
}

export interface BulletMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  /** Target marker. */
  target?: number;
  max?: number;
  /** Background bands, lowest first. */
  ranges?: BulletRange[];
  label?: string;
  tone?: GoatTone;
  valueText?: string;
}

/** Bullet chart: a value bar over qualitative bands with a target tick. Exposed as a meter. */
const BulletMeter = React.forwardRef<HTMLDivElement, BulletMeterProps>(
  ({ value, target, max = 100, ranges, label, tone = "foreground", valueText, className, ...props }, ref) => {
    const pct = (n: number) => `${clamp((n / max) * 100, 0, 100)}%`;
    const bands = ranges ?? [{ to: max * 0.5, tone: "muted-foreground" as GoatTone }, { to: max * 0.8, tone: "muted-foreground" as GoatTone }, { to: max, tone: "muted-foreground" as GoatTone }];
    return (
      <div ref={ref} className={cn("grid gap-1.5", className)} {...props}>
        {label ? <div className="flex justify-between text-sm"><span className="font-medium">{label}</span><span className="text-muted-foreground">{valueText ?? value}</span></div> : null}
        <div role="meter" aria-label={label ?? "Value"} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-valuetext={valueText ?? (target !== undefined ? `${value}, target ${target}` : undefined)} className="relative h-6 overflow-hidden rounded-sm">
          {[...bands].reverse().map((b, i, arr) => (
            <span key={i} data-band className="absolute inset-y-0 left-0" style={{ width: pct(b.to), background: toneColor(b.tone ?? "muted-foreground", 0.1 + 0.1 * (arr.length - 1 - i)) }} />
          ))}
          <span data-bar className="absolute inset-y-2 left-0 rounded-r-sm" style={{ width: pct(value), background: toneColor(tone) }} />
          {target !== undefined ? <span data-target aria-hidden className="absolute inset-y-1 w-0.5 -translate-x-1/2 bg-foreground" style={{ left: pct(target) }} /> : null}
        </div>
      </div>
    );
  }
);
BulletMeter.displayName = "BulletMeter";
export { BulletMeter };
