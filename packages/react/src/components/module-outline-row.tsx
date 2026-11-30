"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OutlineLesson {
  /** Lesson title. */
  title: string;
  /** Length in minutes. */
  minutes: number;
  /** Whether the lesson is published. */
  published: boolean;
}

export interface ModuleOutlineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Module name. */
  module: string;
  /** Lessons in order. */
  lessons: OutlineLesson[];
  /** Whether the lesson list starts open. */
  defaultOpen?: boolean;
}

/** A module outline row. Module name and a summary in words (3 lessons, 24 min, 1 draft), and a chevron button that opens the lesson list, each lesson marked Published or Draft. */
const ModuleOutlineRow = React.forwardRef<HTMLDivElement, ModuleOutlineRowProps>(({ module, lessons, defaultOpen = false, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  const mins = lessons.reduce((a, l) => a + l.minutes, 0);
  const drafts = lessons.filter((l) => !l.published).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card", className)} {...props}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex min-h-12 w-full items-center gap-3 rounded-md p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <span className="min-w-0 flex-1"><span className="block break-words text-sm font-semibold text-foreground">{module}</span><span className="block text-xs text-muted-foreground">{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}, {mins} min, {drafts === 0 ? "all published" : `${drafts} draft`}</span></span>
        <svg aria-hidden viewBox="0 0 20 20" className={cn("h-4 w-4 shrink-0 text-foreground transition-transform duration-200 ease-out", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      {open && (
        <ol id={id} className="space-y-1 border-t-2 border-border p-3">
          {lessons.map((l, i) => (
            <li key={l.title} className="flex items-center gap-2 text-sm">
              <span className="w-5 shrink-0 tabular-nums text-xs text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1 break-words text-foreground">{l.title}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{l.minutes} min</span>
              <span className={cn("shrink-0 rounded-md border-2 px-1.5 text-[11px] font-semibold", l.published ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>{l.published ? "Published" : "Draft"}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
});
ModuleOutlineRow.displayName = "ModuleOutlineRow";

export { ModuleOutlineRow };
