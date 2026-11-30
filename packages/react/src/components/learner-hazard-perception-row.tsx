"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LearnerHazardPerceptionRowProps extends Base {
  /** Clip text, as given. */
  clip: string;
  /** Whether passed. */
  passed: boolean;
}

/** Hazard perception row. Says Passed or Not passed. */
export const LearnerHazardPerceptionRow = React.forwardRef<HTMLDivElement, LearnerHazardPerceptionRowProps>(({ clip, passed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Hazard perception"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{clip}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", passed ? "bg-success/15" : "bg-muted")}>{passed ? "Passed" : "Not passed"}</span>
    </div>
  );
});
LearnerHazardPerceptionRow.displayName = "LearnerHazardPerceptionRow";
