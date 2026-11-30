"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

export interface SyllabusModule { id: string; title: string; lessons: number; minutes: number }

export interface CourseSyllabusCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  instructor: string;
  level?: string;
  modules: readonly SyllabusModule[];
  /** Label of the main button. */
  actionLabel?: string;
  onAction?: () => void;
}

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60 ? `${m % 60}m` : ""}`.trim() : `${m}m`);

/** A course with its modules. The header totals lessons and time, and the module list opens and closes. */
const CourseSyllabusCard = React.forwardRef<HTMLDivElement, CourseSyllabusCardProps>(({ title, instructor, level, modules, actionLabel = "Enrol", onAction, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const lessons = modules.reduce((s, m) => s + m.lessons, 0), mins = modules.reduce((s, m) => s + m.minutes, 0);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="p-4">
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{instructor}{level ? ` · ${level}` : ""}</p>
        <p className="mt-2 text-xs tabular-nums text-muted-foreground">{modules.length} modules · {lessons} lessons · {fmt(mins)}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={onAction} className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background">{actionLabel}</button>
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex h-10 items-center gap-1 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Syllabus <ChevronDownIcon className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} /></button>
        </div>
      </div>
      {open && (
        <ol className="divide-y divide-border border-t border-border">
          {modules.map((m, i) => <li key={m.id} className="flex items-center gap-3 px-4 py-2.5 text-sm"><span className="w-5 tabular-nums text-muted-foreground">{i + 1}</span><span className="flex-1 text-foreground">{m.title}</span><span className="text-xs tabular-nums text-muted-foreground">{m.lessons} lessons · {fmt(m.minutes)}</span></li>)}
        </ol>
      )}
    </div>
  );
});
CourseSyllabusCard.displayName = "CourseSyllabusCard";

export { CourseSyllabusCard };
