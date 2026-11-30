"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ModuleCompletionStepRowProps extends Base {
  module: string;
  /** Lessons finished. */
  done: number;
  /** Lessons in the module. */
  total: number;
}

/** Module completion row. Says Complete, In progress or Not started. */
export const ModuleCompletionStepRow = React.forwardRef<HTMLDivElement, ModuleCompletionStepRowProps>(({ module, done, total, className, label, ...props }, ref) => {
  const state = total > 0 && done >= total ? "Complete" : done > 0 ? "In progress" : "Not started";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? module}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{done} of {total} lessons</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", state === "Complete" ? "bg-success/15" : state === "In progress" ? "bg-primary/10" : "bg-muted")}>{state}</span>
    </div>
  );
});
ModuleCompletionStepRow.displayName = "ModuleCompletionStepRow";
