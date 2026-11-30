"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkillReadiness {
  skill: string;
  /** 0-100 readiness. */
  score: number;
}

export interface ExamReadinessTileProps extends React.HTMLAttributes<HTMLDivElement> {
  exam?: string;
  skills?: SkillReadiness[];
}

const DEMO: SkillReadiness[] = [
  { skill: "Reading", score: 78 },
  { skill: "Listening", score: 64 },
  { skill: "Writing", score: 52 },
  { skill: "Speaking", score: 45 },
];

/** Exam readiness tile: per-skill readiness bars toward the exam. */
export const ExamReadinessTile = React.forwardRef<HTMLDivElement, ExamReadinessTileProps>(function ExamReadinessTile(
  { className, exam = "DELE B1", skills = DEMO, ...props }, ref
) {
  const overall = Math.round(skills.reduce((s, k) => s + k.score, 0) / Math.max(1, skills.length));
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{exam} readiness</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{overall}% overall</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {skills.map((s) => (
          <li key={s.skill} className="flex items-center gap-2">
            <span className="w-16 shrink-0 break-words text-xs text-muted-foreground">{s.skill}</span>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.score} aria-label={`${s.skill} readiness ${s.score}%`} className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
              <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", s.score >= 70 ? "bg-success" : s.score >= 50 ? "bg-warning" : "bg-destructive")} style={{ width: `${s.score}%` }} />
            </div>
            <span className="w-8 shrink-0 text-right text-xs tabular-nums text-foreground">{s.score}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
