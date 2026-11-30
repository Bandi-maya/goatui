"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FilingStageTrackerRowProps extends Base {
  /** Stage names in order. */
  stages: string[];
  /** Index of the current stage. Stages before it are done. */
  current: number;
}

/** Filing stage tracker. Each stage says Done, Current or Next. */
export const FilingStageTrackerRow = React.forwardRef<HTMLDivElement, FilingStageTrackerRowProps>(({ stages, current, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg", className)} {...props}>
      <ol aria-label={label ?? "Filing stages"} className="m-0 flex list-none flex-wrap gap-2 p-0">
        {stages.map((s, i) => (
          <li key={s} aria-current={i === current ? "step" : undefined} className={cn("box-border flex min-w-[6rem] flex-1 flex-col rounded-lg border px-2.5 py-1.5", i === current ? "border-primary bg-primary/10" : "border-border bg-card")}>
            <span className="break-words text-sm font-semibold text-foreground">{s}</span>
            <span className={cn("text-xs", i < current ? "text-success" : "text-muted-foreground")}>{i < current ? "Done" : i === current ? "Current" : "Next"}</span>
          </li>
        ))}
      </ol>
    </div>
  );
});
FilingStageTrackerRow.displayName = "FilingStageTrackerRow";
