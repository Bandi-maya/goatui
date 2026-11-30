"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassStat {
  label: string;
  value: string;
}

export interface GlassStatsRowProps extends Omit<GlassPanelProps, "children"> {
  stats: readonly GlassStat[];
}

/** A row of headline numbers on a liquid glass lens. Renders a definition list. */
const GlassStatsRow = React.forwardRef<HTMLDivElement, GlassStatsRowProps>(({ stats, height = 120, inset = 12, radius = 20, className, ...props }, ref) => (
  <GlassPanel ref={ref} height={height} inset={inset} radius={radius} className={cn("max-w-xl", className)} {...props}>
    <dl className="grid w-full grid-flow-col auto-cols-fr gap-2 text-center">
      {stats.map((s) => (
        <div key={s.label}>
          <dd className="text-xl font-semibold tabular-nums">{s.value}</dd>
          <dt className="text-xs text-white/80">{s.label}</dt>
        </div>
      ))}
    </dl>
  </GlassPanel>
));
GlassStatsRow.displayName = "GlassStatsRow";

export { GlassStatsRow };
