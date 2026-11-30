"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GradebookCellProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Score, or null when not graded. */
  score: number | null;
  max: number;
  /** Accessible name, such as "Maya, Quiz 2". */
  label: string;
  onScoreChange: (next: number | null) => void;
  /** Percent cutoffs for A, B, C and D. Below D is F. */
  cutoffs?: [number, number, number, number];
}

export function letterGrade(pct: number, cutoffs: [number, number, number, number] = [90, 80, 70, 60]) {
  return pct >= cutoffs[0] ? "A" : pct >= cutoffs[1] ? "B" : pct >= cutoffs[2] ? "C" : pct >= cutoffs[3] ? "D" : "F";
}

/** Editable score cell with a letter grade. Enter or blur commits. Empty clears. Scores above max are rejected. */
export const GradebookCell = React.forwardRef<HTMLDivElement, GradebookCellProps>(({ score, max, label, onScoreChange, cutoffs, className, ...props }, ref) => {
  const [text, setText] = React.useState(score === null ? "" : String(score));
  const [bad, setBad] = React.useState(false);
  React.useEffect(() => { setText(score === null ? "" : String(score)); setBad(false); }, [score]);
  const commit = () => {
    const t = text.trim();
    if (t === "") { setBad(false); onScoreChange(null); return; }
    const n = Number(t);
    if (!Number.isFinite(n) || n < 0 || n > max) { setBad(true); return; }
    setBad(false);
    onScoreChange(n);
  };
  const grade = score === null ? null : letterGrade((score / max) * 100, cutoffs);
  return (
    <div ref={ref} className={cn("box-border inline-flex items-center gap-1.5", className)} {...props}>
      <input inputMode="decimal" aria-label={label} aria-invalid={bad} value={text} onChange={(e) => setText(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setText(score === null ? "" : String(score)); setBad(false); } }} className={cn("box-border h-8 w-14 appearance-none rounded-md border bg-card px-2 text-center text-sm tabular-nums text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", bad ? "border-destructive" : "border-border")} />
      <span className="text-xs text-muted-foreground">/ {max}</span>
      {grade && <span className={cn("w-4 text-xs font-semibold", grade === "F" ? "text-destructive" : "text-foreground")}>{grade}</span>}
      {bad && <span role="alert" className="text-[11px] text-destructive">0 to {max}</span>}
    </div>
  );
});
GradebookCell.displayName = "GradebookCell";
