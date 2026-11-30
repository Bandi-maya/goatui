"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface WorkoutExercise {
  name: string;
  /** For example "4 × 8". */
  scheme: string;
}

export interface WorkoutCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  subtitle?: string;
  exercises: readonly WorkoutExercise[];
  targetSets: number;
  sets?: number;
  defaultSets?: number;
  onSetsChange?: (sets: number) => void;
}

const R = 34;
const C = 2 * Math.PI * R;

/** An activity ring that fills as sets are logged. */
const WorkoutCard = React.forwardRef<HTMLDivElement, WorkoutCardProps>(
  ({ title, subtitle, exercises, targetSets, sets, defaultSets = 0, onSetsChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSets);
    const n = sets ?? inner;
    const ring = useSpring(targetSets ? n / targetSets : 0, { stiffness: 90, damping: 14 });
    const done = n >= targetSets;
    return (
      <div ref={ref} className={cn("w-full max-w-[340px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <strong className="block text-lg leading-tight">{title}</strong>
        {subtitle ? <span className="text-xs text-muted-foreground">{subtitle}</span> : null}
        <div className="mt-4 flex items-center gap-4">
          <svg viewBox="0 0 90 90" className="size-24 shrink-0 -rotate-90" role="img" aria-label={`${n} of ${targetSets} sets done`}>
            <circle cx="45" cy="45" r={R} fill="none" strokeWidth="9" className="stroke-secondary" />
            <circle cx="45" cy="45" r={R} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-primary" strokeDasharray={C} strokeDashoffset={(C * (1 - Math.min(1, ring))).toFixed(1)} />
            <g className="rotate-90 origin-center fill-foreground">
              <text x="45" y="45" textAnchor="middle" className="text-[22px] font-bold">{n}</text>
              <text x="45" y="58" textAnchor="middle" className="fill-muted-foreground text-[8px]">of {targetSets} sets</text>
            </g>
          </svg>
          <ul className="flex-1 space-y-1.5 text-sm">
            {exercises.map((e) => (
              <li key={e.name} className="flex justify-between gap-2">
                <span>{e.name}</span>
                <b className="tabular-nums">{e.scheme}</b>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => {
            const next = done ? 0 : n + 1;
            if (sets === undefined) setInner(next);
            onSetsChange?.(next);
          }}
          className="mt-4 min-h-11 w-full rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {done ? "Done, restart" : "Log a set"}
        </button>
      </div>
    );
  }
);
WorkoutCard.displayName = "WorkoutCard";

export { WorkoutCard };
