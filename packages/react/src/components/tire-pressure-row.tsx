"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TirePressureRowProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: string;
  pressureBar?: number;
  /** Recommended pressure, bar. */
  recommendedBar?: number;
}

const toneFor = (p: number, rec: number) => {
  const diff = p - rec;
  if (Math.abs(diff) <= 0.15) return "text-success";
  if (diff < -0.15) return "text-destructive";
  return "text-warning";
};

/** Tire pressure row: per-corner pressure with under/over-inflation tone. */
export const TirePressureRow = React.forwardRef<HTMLDivElement, TirePressureRowProps>(function TirePressureRow(
  { className, position = "Front left", pressureBar = 2.1, recommendedBar = 2.3, ...props }, ref
) {
  const ok = Math.abs(pressureBar - recommendedBar) <= 0.15;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{position}</span>
      <span className={cn("shrink-0 text-sm font-semibold tabular-nums", toneFor(pressureBar, recommendedBar))}>
        {pressureBar.toFixed(1)} bar
      </span>
      <span className="w-16 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
        {ok ? "in range" : `rec ${recommendedBar.toFixed(1)}`}
      </span>
    </div>
  );
});
