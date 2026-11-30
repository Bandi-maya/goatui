"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProjectNotesCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  project?: string;
  notes?: string[];
  updatedAt?: string;
}

/** Project notes sticky card: pinned working notes for the project. */
export const ProjectNotesCard = React.forwardRef<HTMLDivElement, ProjectNotesCardProps>(function ProjectNotesCard(
  { className, project = "Tote bag", notes = ["Use the walking foot for the canvas layers", "Strap length: 60 cm after feedback from last version", "Buy more topstitching thread before step 5"], updatedAt = "edited 2h ago", ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-border pb-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{project} notes</p>
        <span className="shrink-0 text-[10px] text-muted-foreground">{updatedAt}</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {notes.map((n) => (
          <li key={n} className="flex items-start gap-2 text-sm text-foreground">
            <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-primary" />
            <span className="min-w-0 break-words leading-relaxed">{n}</span>
          </li>
        ))}
      </ul>
    </article>
  );
});
