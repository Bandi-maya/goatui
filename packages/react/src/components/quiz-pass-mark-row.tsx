"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface QuizPassMarkRowProps extends Base {
  quiz: string;
  /** Pass mark in percent. */
  passMark: number;
  /** Student score in percent, once taken. */
  score?: number;
}

/** Quiz pass mark row. Says Passed, Not passed or Not taken. */
export const QuizPassMarkRow = React.forwardRef<HTMLDivElement, QuizPassMarkRowProps>(({ quiz, passMark, score, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? quiz}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Pass mark {passMark}%{score !== undefined ? ` · scored ${score}%` : ""}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", score === undefined ? "bg-muted" : score >= passMark ? "bg-success/15" : "bg-destructive/15")}>{score === undefined ? "Not taken" : score >= passMark ? "Passed" : "Not passed"}</span>
    </div>
  );
});
QuizPassMarkRow.displayName = "QuizPassMarkRow";
