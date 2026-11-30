"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface ProgressStage {
  label: string;
}

export interface ProjectProgressRailProps extends React.HTMLAttributes<HTMLDivElement> {
  project?: string;
  stages?: ProgressStage[];
  /** Index of the current stage (0-based). */
  currentStage?: number;
}

const DEMO: ProgressStage[] = [
  { label: "Planning" },
  { label: "Cutting" },
  { label: "Assembly" },
  { label: "Finishing" },
];

/** Project progress rail: vertical stage rail with done/current/upcoming. */
export const ProjectProgressRail = React.forwardRef<HTMLDivElement, ProjectProgressRailProps>(function ProjectProgressRail(
  { className, project = "Tote bag", stages = DEMO, currentStage = 1, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-[220px] rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{project}</p>
      <ol className="mt-2" aria-label={`${project} stages`}>
        {stages.map((s, i) => {
          const done = i < currentStage;
          const current = i === currentStage;
          return (
            <li key={s.label} className="relative flex gap-2.5 pb-4 last:pb-0">
              {i < stages.length - 1 && (
                <span aria-hidden className={cn("absolute left-[9px] top-5 h-full w-0.5", done ? "bg-success" : "bg-muted")} />
              )}
              <span className={cn(
                "z-10 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold",
                done ? "border-success bg-success text-success-foreground" : current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"
              )} aria-hidden="true">
                {done ? <TickIcon size={10} /> : i + 1}
              </span>
              <div className="min-w-0">
                <p className={cn("break-words text-sm", current ? "font-medium text-primary" : done ? "text-muted-foreground" : "text-foreground")}>{s.label}</p>
                {current && <p className="text-[10px] text-muted-foreground">In progress</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
