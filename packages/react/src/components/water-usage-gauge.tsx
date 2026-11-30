"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WaterUsageGaugeProps {
  used: number;
  /** Daily budget in the same unit. */
  budget: number;
  unit?: string;
  label?: string;
  size?: number;
  className?: string;
}

/** Half-circle water gauge against a daily budget. Says how much is left or how far over, and turns warning at 80 percent. */
function WaterUsageGauge({ used, budget, unit = "L", label = "Water today", size = 200, className }: WaterUsageGaugeProps) {
  const r = 80, len = Math.PI * r;
  const ratio = budget > 0 ? used / budget : 0;
  const state = ratio > 1 ? "over" : ratio >= 0.8 ? "high" : "ok";
  const left = budget - used;
  return (
    <figure className={cn("inline-flex flex-col items-center text-foreground", className)} style={{ width: size }}>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={budget} aria-valuenow={Math.min(used, budget)} aria-valuetext={`${used} of ${budget} ${unit}, ${state === "over" ? "over budget" : state === "high" ? "nearly used" : "within budget"}`} className="relative w-full">
        <svg viewBox="0 0 200 110" className="w-full">
          <path d="M20 100 A80 80 0 0 1 180 100" fill="none" strokeWidth="16" strokeLinecap="round" className="stroke-muted" />
          <path d="M20 100 A80 80 0 0 1 180 100" fill="none" strokeWidth="16" strokeLinecap="round" strokeDasharray={`${Math.min(1, ratio) * len} ${len}`} className={cn("transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none", state === "over" ? "stroke-destructive" : state === "high" ? "stroke-warning" : "stroke-primary")} />
        </svg>
        <div className="absolute inset-x-0 bottom-1 text-center"><span className="text-2xl font-semibold tabular-nums">{used}</span><span className="text-sm text-muted-foreground"> {unit}</span></div>
      </div>
      <figcaption className="text-center text-sm"><span className="font-medium">{label}</span><span className={cn("block text-xs", state === "over" ? "text-destructive" : state === "high" ? "text-warning" : "text-muted-foreground")}>{left >= 0 ? `${left} ${unit} left of ${budget}` : `${-left} ${unit} over the ${budget} ${unit} budget`}</span></figcaption>
    </figure>
  );
}

export { WaterUsageGauge };
