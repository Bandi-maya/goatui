"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassMeter {
  label: string;
  value: number;
}

export interface GlassMeterSetProps extends Omit<GlassPanelProps, "children"> {
  meters: readonly GlassMeter[];
  /** Upper bound of every meter. Default 100. */
  max?: number;
}

/** Stack of labelled meters on a glass lens. Each bar is a role=meter with its value. */
const GlassMeterSet = React.forwardRef<HTMLDivElement, GlassMeterSetProps>(({ meters, max = 100, height, className, ...props }, ref) => (
  <GlassPanel ref={ref} height={height ?? 70 + meters.length * 46} radius={20} className={cn("max-w-sm", className)} {...props}>
    <ul className="w-full space-y-3 text-left text-white">
      {meters.map((m) => {
        const pct = Math.max(0, Math.min(100, (m.value / max) * 100));
        return (
          <li key={m.label}>
            <div className="flex justify-between text-sm"><span>{m.label}</span><strong className="tabular-nums">{m.value}</strong></div>
            <div role="meter" aria-label={m.label} aria-valuenow={m.value} aria-valuemin={0} aria-valuemax={max} className="mt-1 h-2 overflow-hidden rounded-full bg-white/25">
              <div className="h-full rounded-full bg-white transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  </GlassPanel>
));
GlassMeterSet.displayName = "GlassMeterSet";

export { GlassMeterSet };
