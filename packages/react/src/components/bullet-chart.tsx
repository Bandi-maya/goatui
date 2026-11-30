"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface BulletRow {
  label: string;
  value: number;
  target: number;
  /** Ascending range ends, such as poor, fair, good. */
  ranges: [number, number, number];
}
export interface BulletChartProps extends Omit<LoaderBaseProps, "children"> {
  rows: BulletRow[];
}

/** Bullet charts: a value bar over qualitative ranges with a target tick. */
export const BulletChart = React.forwardRef<HTMLDivElement, BulletChartProps>(({ rows, className, label = "Bullet chart", ...props }, ref) => (
  <div ref={ref} role="list" aria-label={label} className={cn("box-border grid w-full max-w-md gap-3", className)} {...props}>
    {rows.map((r) => {
      const max = Math.max(r.ranges[2], r.value, r.target, 1);
      const pct = (v: number) => `${Math.min(100, (v / max) * 100)}%`;
      return (
        <div key={r.label} role="listitem" aria-label={`${r.label}: ${r.value} of target ${r.target}`} className="grid gap-1">
          <div className="flex justify-between text-xs"><span className="font-medium text-foreground">{r.label}</span><span className="tabular-nums text-muted-foreground">{r.value} / {r.target}</span></div>
          <div className="relative h-5 overflow-hidden rounded-md bg-muted">
            <span className="absolute inset-y-0 left-0 bg-foreground/10" style={{ width: pct(r.ranges[2]) }} />
            <span className="absolute inset-y-0 left-0 bg-foreground/10" style={{ width: pct(r.ranges[1]) }} />
            <span className="absolute inset-y-0 left-0 bg-foreground/15" style={{ width: pct(r.ranges[0]) }} />
            <motion.span className="absolute inset-y-[7px] left-0 origin-left rounded-sm bg-primary" style={{ width: pct(r.value) }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={springSoft} />
            <span aria-hidden="true" className="absolute inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: pct(r.target) }} />
          </div>
        </div>
      );
    })}
  </div>
));
BulletChart.displayName = "BulletChart";
