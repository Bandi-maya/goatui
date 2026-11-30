"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SoilMoistureMeterProps extends Base {
  /** 0 to 100 percent. */
  percent: number;
  /** Target range in percent. */
  target?: [number, number];
}

/** Soil moisture bar with a target band. The state is written as Dry, Good or Wet. */
export const SoilMoistureMeter = React.forwardRef<HTMLDivElement, SoilMoistureMeterProps>(({ percent, target = [40, 70], className, label, ...props }, ref) => {
  const p = Math.min(100, Math.max(0, Math.round(percent)));
  const state = p < target[0] ? "Dry" : p > target[1] ? "Wet" : "Good";
  return (
    <div ref={ref} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-valuetext={`${p} percent, ${state}`} aria-label={label ?? "Soil moisture"} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Soil moisture"}</span><span className="text-sm font-bold tabular-nums text-foreground">{p}% <span className="text-xs font-semibold">{state}</span></span></div>
      <div className="relative mt-2 h-3 rounded-full bg-muted" aria-hidden>
        <span className="absolute top-0 h-3 rounded-full bg-success/30" style={{ left: `${target[0]}%`, width: `${target[1] - target[0]}%` }} />
        <span className="absolute top-0 h-3 rounded-full bg-primary" style={{ width: `${p}%`, opacity: 0.85 }} />
      </div>
      <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground"><span>0</span><span>Target {target[0]} to {target[1]}</span><span>100</span></div>
    </div>
  );
});
SoilMoistureMeter.displayName = "SoilMoistureMeter";
