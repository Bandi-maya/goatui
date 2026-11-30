"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NeighbourhoodScore {
  label: string;
  score: number;
}

export interface NeighbourhoodScoreTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  scores?: NeighbourhoodScore[];
}

const DEMO: NeighbourhoodScore[] = [
  { label: "Groceries nearby", score: 86 },
  { label: "Quiet at night", score: 54 },
  { label: "Parks", score: 72 },
  { label: "Transit", score: 91 },
];

/** Neighbourhood score tile: area name with a bar per quality, plus an overall score. */
export const NeighbourhoodScoreTile = React.forwardRef<HTMLDivElement, NeighbourhoodScoreTileProps>(function NeighbourhoodScoreTile(
  { className, name = "Indiranagar", scores = DEMO, ...props }, ref
) {
  const overall = scores.length ? Math.round(scores.reduce((s, x) => s + x.score, 0) / scores.length) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{name}</p>
        <p className="shrink-0 text-xl font-semibold tabular-nums text-foreground">{overall}<span className="text-xs font-normal text-muted-foreground">/100</span></p>
      </div>
      <ul className="m-0 mt-2 list-none space-y-1.5 p-0">
        {scores.map((s) => (
          <li key={s.label}>
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="min-w-0 break-words text-muted-foreground">{s.label}</span>
              <span className="shrink-0 font-medium tabular-nums text-foreground">{s.score}</span>
            </div>
            <div className="mt-0.5 h-1.5 w-full rounded-full bg-muted" role="progressbar" aria-valuenow={s.score} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.label}: ${s.score} of 100`}>
              <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", s.score >= 70 ? "bg-success" : s.score >= 50 ? "bg-warning" : "bg-destructive")} style={{ width: `${Math.max(0, Math.min(100, s.score))}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
});
