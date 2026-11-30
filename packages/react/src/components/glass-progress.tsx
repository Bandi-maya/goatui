"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current value. Leave undefined for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Accessible name. Required because a bar has no text of its own. */
  label: string;
  /** Show the percentage to the right. */
  showValue?: boolean;
}

/** Progress bar on a glass track. role=progressbar with value, min and max. Indeterminate when value is undefined. */
export function GlassProgress({ value, max = 100, label, showValue, className, ...props }: GlassProgressProps) {
  const pct = value === undefined ? undefined : Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cn("flex w-full items-center gap-3", className)}>
      <GlassSurface radius={999} className="h-3 flex-1">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value === undefined ? undefined : Math.max(0, Math.min(max, value))}
          className="h-3 overflow-hidden rounded-full p-0.5"
          {...props}
        >
          <div
            className={cn("h-full rounded-full bg-white transition-[width] duration-300 motion-reduce:transition-none", pct === undefined && "w-1/3 animate-pulse motion-reduce:animate-none")}
            style={pct === undefined ? undefined : { width: pct + "%" }}
          />
        </div>
      </GlassSurface>
      {showValue && pct !== undefined && <span aria-hidden="true" className="w-10 text-right text-xs tabular-nums text-white">{Math.round(pct)}%</span>}
    </div>
  );
}
