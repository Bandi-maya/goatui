"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface FunnelStepWorker {
  id: string;
  label: string;
  count: number;
}

export interface FunnelStepsPropsWorker extends React.HTMLAttributes<HTMLOListElement> {
  steps: readonly FunnelStepWorker[];
}

/** Conversion funnel as a list. Each bar is sized against the first step, with step conversion and the biggest drop-off flagged. */
const FunnelStepsWorker = React.forwardRef<HTMLOListElement, FunnelStepsPropsWorker>(({ steps, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const top = steps[0]?.count || 1;
  const drops = steps.map((s, i) => (i === 0 ? 0 : steps[i - 1].count - s.count));
  const worst = drops.indexOf(Math.max(...drops, 0));
  return (
    <ol ref={ref} className={cn("flex flex-col gap-2 rounded-md border border-border bg-card p-3", className)} {...props}>
      {steps.map((s, i) => {
        const conv = i === 0 ? 100 : steps[i - 1].count ? Math.round((s.count / steps[i - 1].count) * 100) : 0;
        return (
          <li key={s.id} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2 text-sm"><span className="truncate text-foreground">{s.label}</span><span className="tabular-nums text-foreground">{s.count.toLocaleString()}</span></div>
            <div className="h-6 overflow-hidden rounded-md bg-muted" aria-hidden>
              <motion.div className={cn("h-full rounded-md", i === 0 ? "bg-primary" : "bg-primary/60")} initial={false} animate={{ width: `${(s.count / top) * 100}%` }} transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.32, 0.72, 0, 1], delay: i * 0.04 }} />
            </div>
            {i > 0 && <p className="text-xs tabular-nums text-muted-foreground">{conv}% of previous step{i === worst && drops[i] > 0 && <span className="ml-2 rounded-sm border border-border px-1 text-[11px] text-foreground">Biggest drop</span>}</p>}
          </li>
        );
      })}
    </ol>
  );
});
FunnelStepsWorker.displayName = "FunnelStepsWorker";

export { FunnelStepsWorker };
