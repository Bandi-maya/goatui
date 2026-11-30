"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface UnitLesson {
  id: string;
  title: string;
  done: boolean;
}
export interface CurriculumUnitCardProps extends Omit<LoaderBaseProps, "children" | "title" | "onToggle"> {
  title: string;
  /** Week range text, such as "Weeks 3 to 5". */
  span: string;
  lessons: UnitLesson[];
  onToggleLesson?: (id: string) => void;
}

/** Curriculum unit with a lesson checklist and completion count. */
export const CurriculumUnitCard = React.forwardRef<HTMLDivElement, CurriculumUnitCardProps>(({ title, span, lessons, onToggleLesson, className, label, ...props }, ref) => {
  const done = lessons.filter((l) => l.done).length;
  return (
    <article ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3"><div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3><p className="m-0 text-xs text-muted-foreground">{span}</p></div><span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">{done}/{lessons.length}</span></div>
      <progress value={done} max={Math.max(1, lessons.length)} aria-label={`${title} progress`} className="sr-only" />
      <span className="relative h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true"><span className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(done / Math.max(1, lessons.length)) * 100}%` }} /></span>
      <ul className="m-0 grid list-none gap-1 p-0">
        {lessons.map((l) => (
          <li key={l.id}>
            <label className="flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-sm text-foreground hover:bg-muted/60">
              <input type="checkbox" checked={l.done} disabled={!onToggleLesson} onChange={() => onToggleLesson?.(l.id)} className="h-4 w-4 accent-[hsl(var(--goat-primary))]" />
              <span className={cn(l.done && "text-muted-foreground line-through")}>{l.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </article>
  );
});
CurriculumUnitCard.displayName = "CurriculumUnitCard";
