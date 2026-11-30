"use client";

import * as React from "react";
import { useTilt } from "../lib/tilt";
import { cn } from "../lib/utils";

export interface InteractiveBentoCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  caption?: string;
  /** Metric series for the area chart. */
  series: readonly number[];
  /** Unit suffix for the headline stat, e.g. "ms". */
  unit?: string;
  badgeLabel?: string;
  /** Delta line, e.g. "-12% vs previous". */
  deltaLabel?: string;
  footLeft?: string;
  footRight?: string;
}

/** A metric bento tile with pointer tilt, cursor glow and an area chart. */
const InteractiveBentoCard = React.forwardRef<HTMLDivElement, InteractiveBentoCardProps>(
  (
    {
      title = "Metric",
      caption,
      series,
      unit = "",
      badgeLabel = "Live",
      deltaLabel,
      footLeft,
      footRight,
      className,
      ...props
    },
    ref
  ) => {
    const tilt = useTilt(4, 1);
    const gid = React.useId();
    const max = Math.max(...series, 1);
    const W = 300;
    const pts = series.map((v, i) => `${((i * W) / Math.max(1, series.length - 1)).toFixed(1)},${(64 - (v / max) * 56).toFixed(1)}`).join(" ");
    const last = series[series.length - 1] ?? 0;
    return (
      <div
        ref={ref}
        className={cn("relative w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card p-4 shadow-sm", className)}
        {...tilt.handlers}
        {...props}
      >
        <div style={tilt.tiltStyle} className="relative">
          <i aria-hidden="true" className="pointer-events-none absolute -inset-4 z-0 transition-opacity" style={tilt.glareStyle} />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <b className="block truncate text-sm font-bold text-foreground">{title}</b>
                {caption && <span className="block truncate text-[11px] text-muted-foreground">{caption}</span>}
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                <i aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                {badgeLabel}
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <b className="text-2xl font-black tabular-nums text-foreground">
                {last}
                {unit && <span className="ml-0.5 text-sm font-bold text-muted-foreground">{unit}</span>}
              </b>
              {deltaLabel && <span className="text-[11px] font-semibold text-primary">{deltaLabel}</span>}
            </div>
            <svg
              viewBox={`0 0 ${W} 72`}
              preserveAspectRatio="none"
              role="img"
              aria-label={`Line chart ending at ${last}${unit ? " " + unit : ""}`}
              className="mt-2 h-16 w-full"
            >
              <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity=".18" />
                  <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,72 ${pts} ${W},72`} fill={`url(#${gid})`} />
              <polyline points={pts} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {(footLeft || footRight) && (
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                <span>{footLeft}</span>
                <span className="font-mono tabular-nums">{footRight}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);
InteractiveBentoCard.displayName = "InteractiveBentoCard";

export { InteractiveBentoCard };
