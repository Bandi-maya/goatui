"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CurvePoint {
  socLabel: string;
  kw: number;
}

const DEFAULT_CURVE: CurvePoint[] = [
  { socLabel: "10%", kw: 118 },
  { socLabel: "20%", kw: 122 },
  { socLabel: "30%", kw: 120 },
  { socLabel: "40%", kw: 112 },
  { socLabel: "50%", kw: 96 },
  { socLabel: "60%", kw: 74 },
  { socLabel: "70%", kw: 52 },
  { socLabel: "80%", kw: 31 },
  { socLabel: "90%", kw: 14 },
];

/** Session power curve: kW at each charge level, with the post-80 taper marked. */
export interface ChargingCurveStripProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  curve?: CurvePoint[];
  taperFromLabel?: string;
}

export const ChargingCurveStrip = React.forwardRef<HTMLDivElement, ChargingCurveStripProps>(
  function ChargingCurveStrip(
    {
      className,
      title = "This session's charging curve",
      curve = DEFAULT_CURVE,
      taperFromLabel = "80%",
      ...props
    },
    ref
  ) {
    const [active, setActive] = React.useState<CurvePoint | null>(null);
    const max = Math.max(...curve.map((p) => p.kw));
    const taperIndex = curve.findIndex((p) => p.socLabel === taperFromLabel);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{title}</p>
          <p aria-live="polite" className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {active ? `${active.kw} kW at ${active.socLabel}` : `peak ${max} kW`}
          </p>
        </div>
        <div className="mt-3 flex h-20 items-end gap-1" role="list" aria-label="Power by charge level">
          {curve.map((point, i) => {
            const tapered = taperIndex >= 0 && i >= taperIndex;
            return (
              <button
                key={point.socLabel}
                type="button"
                role="listitem"
                aria-pressed={active?.socLabel === point.socLabel}
                aria-label={`${point.kw} kilowatts at ${point.socLabel}`}
                onClick={() =>
                  setActive((cur) => (cur?.socLabel === point.socLabel ? null : point))
                }
                className="flex min-w-0 flex-1 flex-col items-center gap-1"
              >
                <span
                  className={cn(
                    "w-full rounded-sm transition-all",
                    tapered ? "bg-warning/70" : "bg-primary",
                    active && active.socLabel !== point.socLabel ? "opacity-30" : "opacity-100"
                  )}
                  style={{ height: `${Math.max(6, (point.kw / max) * 72)}px` }}
                />
                <span className="text-[9px] tabular-nums text-muted-foreground">
                  {point.socLabel}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Power tapers after {taperFromLabel} to protect the battery.
        </p>
      </div>
    );
  }
);

export default ChargingCurveStrip;
