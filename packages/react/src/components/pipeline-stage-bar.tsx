"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/jobs-utils";

export interface PipelineStage {
  label: string;
  count: number;
}

export interface PipelineStageBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  stages: readonly PipelineStage[];
  title?: string;
}

/** A hiring funnel. Each bar is sized against the first stage. Shows the step conversion. */
const PipelineStageBar = React.forwardRef<HTMLDivElement, PipelineStageBarProps>(({ stages, title = "Pipeline", className, ...props }, ref) => {
  const top = Math.max(1, stages[0]?.count ?? 1);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <strong className="text-sm">{title}</strong>
      <ol className="mt-3 space-y-2">
        {stages.map((s, i) => {
          const prev = i > 0 ? stages[i - 1].count : null;
          const conv = prev ? Math.round((s.count / prev) * 100) : null;
          return (
            <li key={s.label}>
              <div className="flex justify-between text-xs">
                <span className="font-medium">{s.label}</span>
                <span className="tabular-nums text-muted-foreground">{s.count}{conv !== null ? ` · ${conv}% of ${stages[i - 1].label.toLowerCase()}` : ""}</span>
              </div>
              <div role="meter" aria-label={`${s.label} count`} aria-valuemin={0} aria-valuemax={top} aria-valuenow={s.count} className="mt-1 h-3 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(s.count / top) * 100}%`, opacity: 1 - i * 0.12 }} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
PipelineStageBar.displayName = "PipelineStageBar";

export { PipelineStageBar };
