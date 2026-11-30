"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BurndownMiniProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Points remaining at the end of each day so far; the first value is the starting scope. */
  remaining: number[];
  /** Total days in the sprint, so the ideal line reaches zero at the end. */
  totalDays: number;
}

/** A small burndown chart in SVG: the ideal line, the actual line, a dot on today, and a text verdict (ahead, on track, behind). */
const BurndownMini = React.forwardRef<HTMLDivElement, BurndownMiniProps>(({ remaining, totalDays, className, ...props }, ref) => {
  const W = 240, H = 100, P = 8; const start = remaining[0] ?? 0; const day = remaining.length - 1;
  const x = (i: number) => P + (i / Math.max(totalDays, 1)) * (W - 2 * P);
  const y = (v: number) => P + (1 - (start ? v / start : 0)) * (H - 2 * P);
  const ideal = start * (1 - day / Math.max(totalDays, 1)); const now = remaining[day] ?? 0;
  const diff = Math.round(now - ideal);
  const verdict = diff <= -1 ? "Ahead by " + Math.abs(diff) + " pts" : diff >= 1 ? "Behind by " + diff + " pts" : "On track";
  return (
    <div ref={ref} className={cn("w-64 max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
      <svg role="img" aria-label={"Burndown. " + verdict} viewBox={"0 0 " + W + " " + H} className="block h-auto w-full">
        <line x1={x(0)} y1={y(start)} x2={x(totalDays)} y2={y(0)} className="stroke-border" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
        <polyline points={remaining.map((v, i) => x(i) + "," + y(v)).join(" ")} fill="none" className="stroke-primary" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(day)} cy={y(now)} r="5" className="fill-card stroke-primary" strokeWidth="3" />
      </svg>
      <p className="m-0 mt-1 flex justify-between text-xs tabular-nums"><span className="font-medium text-foreground">{verdict}</span><span className="text-muted-foreground">{now} pts left</span></p>
    </div>
  );
});
BurndownMini.displayName = "BurndownMini";

export { BurndownMini };
