"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface VelocityPoint {
  sprint: string;
  committed: number;
  completed: number;
}

export interface VelocityTrendTileProps extends React.HTMLAttributes<HTMLDivElement> {
  sprints?: VelocityPoint[];
}

const DEMO: VelocityPoint[] = [
  { sprint: "S21", committed: 32, completed: 28 },
  { sprint: "S22", committed: 30, completed: 30 },
  { sprint: "S23", committed: 34, completed: 31 },
  { sprint: "S24", committed: 33, completed: 35 },
];

/** Velocity trend tile: committed vs completed per sprint with average. */
export const VelocityTrendTile = React.forwardRef<HTMLDivElement, VelocityTrendTileProps>(function VelocityTrendTile(
  { className, sprints = DEMO, ...props }, ref
) {
  const avg = sprints.length ? Math.round(sprints.reduce((a, s) => a + s.completed, 0) / sprints.length) : 0;
  const max = Math.max(...sprints.map((s) => Math.max(s.committed, s.completed)), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Velocity</p>
        <span className="text-xs tabular-nums text-muted-foreground">avg {avg} pts</span>
      </div>
      <div className="mt-3 flex items-end gap-3">
        <div className="flex flex-1 items-end gap-1.5" role="img" aria-label={`Velocity per sprint: ${sprints.map((s) => `${s.sprint} ${s.completed}/${s.committed}`).join(", ")}`}>
          {sprints.map((s) => (
            <div key={s.sprint} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex h-16 w-full items-end justify-center gap-0.5">
                <span title={`${s.sprint} committed ${s.committed}`} className="w-2 rounded-sm bg-muted-foreground/40" style={{ height: `${(s.committed / max) * 100}%` }} />
                <span title={`${s.sprint} completed ${s.completed}`} className={cn("w-2 rounded-sm", s.completed >= s.committed ? "bg-success" : "bg-primary")} style={{ height: `${(s.completed / max) * 100}%` }} />
              </div>
              <span className="text-[9px] tabular-nums text-muted-foreground">{s.sprint}</span>
            </div>
          ))}
        </div>
        <Sparkline data={sprints.map((s) => ({ value: s.completed }))} className="h-10 w-16 shrink-0 text-primary" />
      </div>
      <div className="mt-2 flex gap-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-muted-foreground/40" />Committed</span>
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-primary" />Completed</span>
      </div>
    </div>
  );
});
