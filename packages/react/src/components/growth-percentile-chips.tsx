"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GrowthMetric {
  label: string;
  percentile: number;
  value: string;
}

export interface GrowthPercentileChipsProps extends React.HTMLAttributes<HTMLDivElement> {
  metrics?: GrowthMetric[];
  age?: string;
}

const DEMO: GrowthMetric[] = [
  { label: "Weight", percentile: 62, value: "8.4 kg" },
  { label: "Height", percentile: 55, value: "71 cm" },
  { label: "Head", percentile: 70, value: "44.5 cm" },
];

/** Growth percentile chip row: WHO percentile per measurement. */
export const GrowthPercentileChips = React.forwardRef<HTMLDivElement, GrowthPercentileChipsProps>(function GrowthPercentileChips(
  { className, metrics = DEMO, age = "9 months", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <p className="mb-1.5 break-words text-xs text-muted-foreground">Growth at {age}</p>
      <div className="flex w-full flex-wrap gap-1.5">
        {metrics.map((m) => (
          <span key={m.label} className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs">
            <span className="break-words text-muted-foreground">{m.label}</span>
            <span className="font-semibold tabular-nums text-foreground">P{m.percentile}</span>
            <span className="tabular-nums text-muted-foreground">{m.value}</span>
          </span>
        ))}
      </div>
    </div>
  );
});
