"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GradeEntry { id: string; subject: string; /** Score from 0 to 100. */ score: number; /** Weight in the average, default 1. */ weight?: number }

export interface GradeSummaryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  grades: readonly GradeEntry[];
  /** Score needed to pass. Marks subjects below it. */
  passMark?: number;
  /** Letter bands, highest first. */
  bands?: readonly { min: number; letter: string }[];
}

const DEFAULT_BANDS = [{ min: 90, letter: "A" }, { min: 80, letter: "B" }, { min: 70, letter: "C" }, { min: 60, letter: "D" }, { min: 0, letter: "F" }] as const;

/** Weighted average with a letter, plus the best and weakest subject and a bar per subject. Subjects under the pass mark are flagged. */
const GradeSummaryCard = React.forwardRef<HTMLDivElement, GradeSummaryCardProps>(({ grades, passMark = 60, bands = DEFAULT_BANDS, className, ...props }, ref) => {
  const w = grades.reduce((s, g) => s + (g.weight ?? 1), 0) || 1;
  const avg = grades.reduce((s, g) => s + g.score * (g.weight ?? 1), 0) / w;
  const letter = (n: number) => bands.find((b) => n >= b.min)?.letter ?? "-";
  const sorted = [...grades].sort((a, b) => b.score - a.score);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-4">
        <span aria-label={`Grade ${letter(avg)}`} className="flex h-16 w-16 items-center justify-center rounded-md bg-primary text-3xl font-semibold text-primary-foreground">{letter(avg)}</span>
        <div><p className="text-2xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}%</p><p className="text-xs text-muted-foreground">{sorted[0] && `Best: ${sorted[0].subject}`}{sorted.length > 1 && ` · Weakest: ${sorted[sorted.length - 1].subject}`}</p></div>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {grades.map((g) => (
          <li key={g.id} className="flex items-center gap-3 text-sm">
            <span className="w-24 truncate text-foreground">{g.subject}</span>
            <span role="progressbar" aria-label={g.subject} aria-valuemin={0} aria-valuemax={100} aria-valuenow={g.score} className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className={cn("block h-full rounded-full", g.score < passMark ? "bg-destructive" : "bg-primary")} style={{ width: `${g.score}%` }} /></span>
            <span className="w-10 text-right tabular-nums text-foreground">{g.score}</span>
            <span className="w-4 text-xs text-muted-foreground">{letter(g.score)}</span>
            {g.score < passMark && <span className="sr-only">Below pass mark</span>}
          </li>
        ))}
      </ul>
    </div>
  );
});
GradeSummaryCard.displayName = "GradeSummaryCard";

export { GradeSummaryCard };
