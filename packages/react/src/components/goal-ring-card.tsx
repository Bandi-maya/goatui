"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface GoalRingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  /** Amount reached so far. Controlled. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  goal: number;
  /** Amount added or removed by the step buttons. */
  step?: number;
  unit?: string;
}

/** A goal as a ring with the number in the middle and step buttons to log progress. The ring turns solid at the goal. */
const GoalRingCard = React.forwardRef<HTMLDivElement, GoalRingCardProps>(({ label, value, defaultValue = 0, onValueChange, goal, step = 1, unit = "", className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const pct = goal > 0 ? Math.min(v / goal, 1) : 0;
  const r = 42, c = 2 * Math.PI * r;
  const done = v >= goal;
  const btn = "flex h-10 w-10 items-center justify-center rounded-md border border-border text-lg text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";
  return (
    <div ref={ref} className={cn("flex items-center gap-4 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="relative h-28 w-28 shrink-0" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={goal} aria-valuenow={v}>
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" className="stroke-border" />
          <motion.circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-primary" strokeDasharray={c} initial={false} animate={{ strokeDashoffset: c * (1 - pct) }} transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.32, 0.72, 0, 1] }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-semibold tabular-nums text-foreground">{v}</span><span className="text-[11px] text-muted-foreground">of {goal}{unit && ` ${unit}`}</span></div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{done ? "Goal reached" : `${goal - v}${unit && ` ${unit}`} to go`}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" aria-label={`Remove ${step}`} disabled={v <= 0} onClick={() => setV(Math.max(0, v - step))} className={btn}>-</button>
          <button type="button" aria-label={`Add ${step}`} onClick={() => setV(v + step)} className={btn}>+</button>
        </div>
      </div>
    </div>
  );
});
GoalRingCard.displayName = "GoalRingCard";

export { GoalRingCard };
