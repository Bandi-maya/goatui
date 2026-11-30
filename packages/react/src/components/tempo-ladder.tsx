"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TempoStep {
  bpm: number;
  reached?: boolean;
}

export interface TempoLadderProps extends React.HTMLAttributes<HTMLDivElement> {
  piece?: string;
  steps?: TempoStep[];
  goalBpm?: number;
}

const DEMO: TempoStep[] = [
  { bpm: 60, reached: true },
  { bpm: 72, reached: true },
  { bpm: 84, reached: true },
  { bpm: 96, reached: false },
  { bpm: 108, reached: false },
  { bpm: 120, reached: false },
];

/** Goal tempo ladder: steps from practice tempo to goal tempo. */
export const TempoLadder = React.forwardRef<HTMLDivElement, TempoLadderProps>(function TempoLadder(
  { className, piece = "Clair de lune", steps = DEMO, goalBpm = 120, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{piece}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">goal {goalBpm} BPM</span>
      </div>
      <ol className="mt-2 flex items-end gap-1.5" aria-label="Tempo steps">
        {steps.map((s, i) => (
          <li key={s.bpm} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <div
              className={cn("w-full rounded-t-md", s.reached ? "bg-primary" : "bg-muted")}
              style={{ height: `${18 + i * 7}px` }}
              aria-hidden="true"
            />
            <span className={cn("text-[10px] tabular-nums", s.reached ? "font-medium text-foreground" : "text-muted-foreground")}>{s.bpm}</span>
          </li>
        ))}
      </ol>
      <p className="mt-1.5 text-[10px] text-muted-foreground">Steps reached are filled. Next step: {steps.find((s) => !s.reached)?.bpm ?? goalBpm} BPM.</p>
    </div>
  );
});
