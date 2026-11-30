"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProjectStageStepperProps extends Base {
  stages: string[];
  /** Index of the current stage, from 0. */
  current: number;
}

/** Project stage stepper. Each stage says Done, Now or Next in words. */
export const ProjectStageStepper = React.forwardRef<HTMLOListElement, ProjectStageStepperProps>(({ stages, current, className, label, ...props }, ref) => (
  <ol ref={ref} aria-label={label ?? "Project stages"} className={cn("m-0 box-border flex w-full max-w-lg list-none flex-wrap gap-2 p-0", className)} {...(props as React.OlHTMLAttributes<HTMLOListElement>)}>
    {stages.map((s, i) => {
      const state = i < current ? "Done" : i === current ? "Now" : "Next";
      return (
        <li key={`${s}-${i}`} aria-current={i === current ? "step" : undefined} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold text-foreground", i === current ? "border-primary bg-primary/10" : "border-border", i < current ? "bg-muted" : "")}>
          <span className="tabular-nums text-muted-foreground">{i + 1}</span><span>{s}</span><span className="font-normal text-muted-foreground">{state}</span>
        </li>
      );
    })}
  </ol>
));
ProjectStageStepper.displayName = "ProjectStageStepper";
