"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface Milestone {
  id: string;
  title: string;
  due?: string;
  /** Completed share from 0 to 100. */
  progress: number;
  note?: string;
}

export interface MilestoneListProps extends React.HTMLAttributes<HTMLOListElement> {
  milestones: readonly Milestone[];
}

/** Milestones with a progress bar each. At 100 the marker turns into a check and the title is struck through. */
const MilestoneList = React.forwardRef<HTMLOListElement, MilestoneListProps>(({ milestones, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  return (
    <ol ref={ref} className={cn("flex flex-col", className)} {...props}>
      {milestones.map((m, i) => {
        const p = Math.min(Math.max(m.progress, 0), 100);
        const done = p >= 100;
        return (
          <li key={m.id} className="relative flex gap-3 pb-5 last:pb-0">
            {i < milestones.length - 1 && <span aria-hidden className="absolute bottom-0 left-3 top-7 w-0.5 -translate-x-1/2 rounded-full bg-border" />}
            <span aria-hidden className={cn("z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2", done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background")}>
              {done && <CheckIcon className="h-3.5 w-3.5" />}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className={cn("truncate text-sm font-medium", done ? "text-muted-foreground line-through" : "text-foreground")}>{m.title}</p>
                {m.due && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{m.due}</span>}
              </div>
              {m.note && <p className="mt-0.5 text-xs text-muted-foreground">{m.note}</p>}
              <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-label={`${m.title} progress`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                <motion.div className="h-full origin-left rounded-full bg-primary" initial={false} animate={{ width: `${p}%` }} transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.32, 0.72, 0, 1] }} />
              </div>
              <p className="mt-1 text-right text-[11px] tabular-nums text-muted-foreground">{p}%</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
});
MilestoneList.displayName = "MilestoneList";

export { MilestoneList };
