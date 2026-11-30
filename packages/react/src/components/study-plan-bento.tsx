"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoCheckCircleIcon, BentoFlameIcon, BentoTargetIcon } from "./bento-shared";

export interface StudySubject {
  name: string;
  pct: number;
}

export interface StudyTask {
  task: string;
  done: boolean;
}

export interface StudyPlanBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  streakIcon?: React.ReactNode;
  streakLabel?: string;
  subjects?: StudySubject[];
  subjectsTitle?: string;
  targetsTitle?: string;
  targetsIcon?: React.ReactNode;
  tasks?: StudyTask[];
}

/** Study plan bento: exam countdown header, subject progress bars and today's targets. */
const StudyPlanBento = React.forwardRef<HTMLElement, StudyPlanBentoProps>(
  (
    {
      headerIcon,
      title = "41 days to the exam",
      subtitle = "Syllabus 65% covered, on pace",
      streakIcon = <BentoFlameIcon size={12} />,
      streakLabel = "12-day streak",
      subjects = [
        { name: "Physics", pct: 68 },
        { name: "Chemistry", pct: 45 },
        { name: "Maths", pct: 82 },
      ],
      subjectsTitle = "Subjects",
      targetsTitle = "Today's targets",
      targetsIcon = <BentoTargetIcon size={12} className="text-muted-foreground" />,
      tasks = [
        { task: "Rotational motion problems 14 to 30", done: true },
        { task: "Revise organic name reactions", done: true },
        { task: "One full mock, maths paper 2", done: false },
      ],
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Study plan" {...props}>
      <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
        <div className="flex min-w-0 items-center gap-3">
          {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{title}</span>
            <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
          </span>
        </div>
        {streakLabel && (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
            {streakIcon}
            {streakLabel}
          </span>
        )}
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{subjectsTitle}</span>
        <div className="mt-2.5 space-y-2.5">
          {subjects.map((s) => (
            <div key={s.name}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">{s.name}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground">{s.pct}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, s.pct))}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
        <div className="flex items-center gap-1.5">
          {targetsIcon}
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{targetsTitle}</span>
        </div>
        <ul className="mt-2.5 space-y-2">
          {tasks.map((t) => (
            <li key={t.task} className="flex items-start gap-2">
              <BentoCheckCircleIcon size={14} className={cn("mt-px shrink-0", t.done ? "text-primary" : "text-muted-foreground/40")} />
              <span className={cn("text-[11px] leading-snug", t.done ? "text-muted-foreground line-through" : "text-foreground")}>{t.task}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
);
StudyPlanBento.displayName = "StudyPlanBento";

export { StudyPlanBento };
