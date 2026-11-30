"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LessonProgressSkillRowProps extends Base {
  /** Skill name, for example "Parallel parking". */
  skill: string;
  level: "learning" | "practising" | "confident";
}

/** Lesson progress skill row. Says Learning, Practising or Confident. */
export const LessonProgressSkillRow = React.forwardRef<HTMLDivElement, LessonProgressSkillRowProps>(({ skill, level, className, label, ...props }, ref) => {
  const names = { learning: "Learning", practising: "Practising", confident: "Confident" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? skill}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", level === "confident" ? "bg-success/15" : level === "practising" ? "bg-primary/10" : "bg-muted")}>{names[level]}</span>
    </div>
  );
});
LessonProgressSkillRow.displayName = "LessonProgressSkillRow";
