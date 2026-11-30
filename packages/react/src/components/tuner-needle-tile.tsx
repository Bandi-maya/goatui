"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TunerNeedleTileProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
  /** Cents off pitch, -50 (flat) to 50 (sharp). */
  cents?: number;
  /** Detected frequency in Hz. */
  hz?: number;
}

/** Tuner needle tile: note, cents-off indicator arc and frequency. */
export const TunerNeedleTile = React.forwardRef<HTMLDivElement, TunerNeedleTileProps>(function TunerNeedleTile(
  { className, note = "A", cents = -8, hz = 438.6, ...props }, ref
) {
  const clamped = Math.max(-50, Math.min(50, cents));
  const inTune = Math.abs(clamped) <= 5;
  const deg = (clamped / 50) * 45;
  return (
    <div ref={ref} className={cn("w-full max-w-[180px] rounded-xl border border-border bg-card p-4 text-center", className)} {...props}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Tuner</p>
      <p className={cn("mt-1 text-3xl font-semibold tabular-nums", inTune ? "text-success" : "text-foreground")}>{note}</p>
      <div className="relative mx-auto mt-2 h-10 w-28" role="meter" aria-label={`Pitch offset ${clamped} cents`} aria-valuemin={-50} aria-valuemax={50} aria-valuenow={clamped}>
        <div className="absolute inset-x-0 bottom-0 h-10 overflow-hidden">
          <div className="mx-auto size-28 rounded-full border-4 border-muted" />
        </div>
        <div
          className="absolute bottom-0 left-1/2 h-10 w-0.5 origin-bottom rounded bg-primary transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-50%) rotate(${deg}deg)` }}
        />
        <div className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1 rounded-full bg-foreground" />
      </div>
      <div className="mt-2 flex items-baseline justify-center gap-1.5 text-xs tabular-nums">
        <span className="text-muted-foreground">{hz.toFixed(1)} Hz</span>
        <span className={inTune ? "font-medium text-success" : "font-medium text-warning"}>{inTune ? "in tune" : `${clamped > 0 ? "+" : ""}${clamped} cents`}</span>
      </div>
    </div>
  );
});
