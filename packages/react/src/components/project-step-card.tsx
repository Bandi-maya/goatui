"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProjectStepCardProps extends React.HTMLAttributes<HTMLDivElement> {
  step?: number;
  title?: string;
  detail?: string;
  durationMin?: number;
  /** Photo slot is empty until a photo is attached. */
  hasPhoto?: boolean;
  current?: boolean;
}

/** Project step card with photo slot: ordered step with duration and photo area. */
export const ProjectStepCard = React.forwardRef<HTMLDivElement, ProjectStepCardProps>(function ProjectStepCard(
  { className, step = 2, title = "Cut the fabric pieces", detail = "Follow the pattern layout; remember the 1 cm seam allowance.", durationMin = 40, hasPhoto = false, current = false, ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border p-3", current ? "border-primary bg-primary/5" : "border-border bg-card", className)} {...props}>
      <div className="flex items-start gap-3">
        <div className={cn("flex h-16 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed", hasPhoto ? "border-border bg-muted" : "border-border bg-muted/50")} aria-label={hasPhoto ? "Step photo attached" : "No photo yet"}>
          {hasPhoto ? (
            <span className="text-[9px] text-muted-foreground">Photo</span>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5 fill-muted-foreground/50" aria-hidden="true"><path d="M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 11l2.5 3 3.5-4.5L19 15H5l3.5-4z" /></svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Step {step} &middot; {durationMin} min</p>
          <p className="break-words text-sm font-medium text-foreground">{title}</p>
          <p className="break-words text-xs leading-relaxed text-muted-foreground">{detail}</p>
        </div>
      </div>
    </article>
  );
});
