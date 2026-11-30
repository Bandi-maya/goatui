"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/health-utils";

export interface HeartRateCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  bpm: number;
  /** Recent samples, oldest first. */
  samples: readonly number[];
  zone?: string;
  resting?: number;
  title?: string;
}

/** Current heart rate with a sparkline of recent samples. The number is a live status. */
const HeartRateCard = React.forwardRef<HTMLDivElement, HeartRateCardProps>(({ bpm, samples, zone, resting, title = "Heart rate", className, ...props }, ref) => {
  const lo = Math.min(...samples, bpm);
  const hi = Math.max(...samples, bpm);
  const span = Math.max(1, hi - lo);
  const W = 200;
  const H = 48;
  const pts = samples.map((v, i) => `${samples.length > 1 ? (i / (samples.length - 1)) * W : 0},${H - ((v - lo) / span) * (H - 6) - 3}`).join(" ");
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
      <div className="flex items-center justify-between">
        <strong className="text-sm">{title}</strong>
        {zone ? <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">{zone}</span> : null}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span role="status" aria-label={`${bpm} beats per minute`} className="text-4xl font-bold tabular-nums">{bpm}</span>
        <span className="text-sm text-muted-foreground">bpm</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Range ${lo} to ${hi} bpm over the last ${samples.length} samples`} className="mt-2 h-12 w-full">
        <polyline points={pts} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary" />
      </svg>
      <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>Min {lo}</span>
        {resting !== undefined ? <span>Resting {resting}</span> : null}
        <span>Max {hi}</span>
      </div>
    </div>
  );
});
HeartRateCard.displayName = "HeartRateCard";

export { HeartRateCard };
