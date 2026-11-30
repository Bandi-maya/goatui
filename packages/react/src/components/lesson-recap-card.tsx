"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface LessonRecapCardProps extends React.HTMLAttributes<HTMLDivElement> {
  teacher?: string;
  date?: string;
  summary?: string;
  homework?: string[];
}

/** Lesson recap card: teacher summary plus homework assignments. */
export const LessonRecapCard = React.forwardRef<HTMLDivElement, LessonRecapCardProps>(function LessonRecapCard(
  { className, teacher = "Maria Lopez", date = "Dec 3 lesson", summary = "Worked on left-hand arpeggios and dynamics in the second movement.", homework = ["Scales at 80 BPM", "Bars 12-20, hands separate", "Listen to the reference recording"], ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={teacher} size={32} className="shrink-0" />
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-foreground">{teacher}</p>
          <p className="break-words text-xs text-muted-foreground">{date}</p>
        </div>
      </div>
      <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">{summary}</p>
      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Homework</p>
      <ul className="mt-1 space-y-1">
        {homework.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-foreground">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
            <span className="min-w-0 break-words">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
});
