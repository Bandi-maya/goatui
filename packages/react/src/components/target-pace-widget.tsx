"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TargetPaceWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  actual: number;
  target: number;
  /** Share of the period that has passed, 0 to 1. The tick marks where you should be. */
  elapsed: number;
  format?: (n: number) => string;
}

/** Progress against a target with a pace tick. Says whether you are ahead of or behind where the calendar says you should be. */
const TargetPaceWidget = React.forwardRef<HTMLDivElement, TargetPaceWidgetProps>(({ label, actual, target, elapsed, format = (n) => n.toLocaleString(), className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const e = Math.min(Math.max(elapsed, 0), 1);
  const expected = target * e;
  const gap = actual - expected;
  const pct = target > 0 ? Math.min(actual / target, 1) * 100 : 0;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm text-muted-foreground">{label}</p><p className="text-xs tabular-nums text-muted-foreground">Target {format(target)}</p></div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{format(actual)}</p>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(actual, target)} className="relative mt-3 h-3 rounded-full bg-muted">
        <motion.div className="h-full rounded-full bg-primary" initial={false} animate={{ width: `${pct}%` }} transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.32, 0.72, 0, 1] }} />
        <span aria-hidden className="absolute -top-1 h-5 w-0.5 rounded-full bg-foreground" style={{ left: `${e * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground"><span className="font-medium text-foreground">{gap >= 0 ? "Ahead" : "Behind"} by {format(Math.abs(Math.round(gap)))}</span> at {Math.round(e * 100)}% of the period</p>
    </div>
  );
});
TargetPaceWidget.displayName = "TargetPaceWidget";

export { TargetPaceWidget };
