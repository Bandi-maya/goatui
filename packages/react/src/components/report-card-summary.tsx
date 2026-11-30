"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";
import { letterGrade } from "./gradebook-cell";

export interface SubjectResult {
  subject: string;
  /** Percent 0 to 100. */
  score: number;
  /** Class average percent, for comparison. */
  classAverage?: number;
}
export interface ReportCardSummaryProps extends Omit<LoaderBaseProps, "children" | "title" | "results"> {
  student: string;
  term: string;
  results: SubjectResult[];
  teacherNote?: string;
}

/** Term report: each subject with a letter grade and bar, an overall average and an optional teacher note. */
export const ReportCardSummary = React.forwardRef<HTMLDivElement, ReportCardSummaryProps>(({ student, term, results, teacherNote, className, label, ...props }, ref) => {
  const avg = results.length ? results.reduce((n, r) => n + r.score, 0) / results.length : 0;
  return (
    <article ref={ref} aria-label={label ?? `${student}, ${term}`} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">{student}</h3><p className="m-0 text-xs text-muted-foreground">{term}</p></div>
        <div className="grid justify-items-end gap-0.5"><span className="text-xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}%</span><span className="text-xs text-muted-foreground">Overall {letterGrade(avg)}</span></div>
      </div>
      <ul className="m-0 grid list-none gap-2 p-0">
        {results.map((r) => (
          <li key={r.subject} className="grid gap-1">
            <span className="flex items-baseline justify-between text-xs"><span className="text-foreground">{r.subject}</span><span className="tabular-nums text-muted-foreground"><span className="font-semibold text-foreground">{letterGrade(r.score)}</span> {Math.round(r.score)}%</span></span>
            <span className="relative h-1.5 rounded-full bg-muted" aria-hidden="true">
              <span className={cn("absolute inset-y-0 left-0 rounded-full", r.score >= 60 ? "bg-primary" : "bg-destructive")} style={{ width: `${Math.max(0, Math.min(100, r.score))}%` }} />
              {r.classAverage !== undefined && <span className="absolute -inset-y-0.5 w-0.5 -translate-x-1/2 rounded-full bg-foreground/60" style={{ left: `${r.classAverage}%` }} />}
            </span>
            {r.classAverage !== undefined && <span className="sr-only">Class average {Math.round(r.classAverage)}%</span>}
          </li>
        ))}
      </ul>
      {results.some((r) => r.classAverage !== undefined) && <p className="m-0 text-[11px] text-muted-foreground">Tick marks show the class average.</p>}
      {teacherNote && <p className="m-0 border-t border-border pt-3 text-xs text-foreground">{teacherNote}</p>}
    </article>
  );
});
ReportCardSummary.displayName = "ReportCardSummary";
