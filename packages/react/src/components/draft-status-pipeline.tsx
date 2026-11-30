"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DraftPipelineStage { id: string; label: string; count: number }

export interface DraftStatusPipelineProps extends Omit<LoaderBaseProps, "children"> {
  stages: DraftPipelineStage[];
  /** Selected stage id. */
  value?: string | null;
  onValueChange?: (id: string) => void;
}

/** Row of content stages with counts and a proportional bar. Stages are toggle buttons. */
export const DraftStatusPipeline = React.forwardRef<HTMLDivElement, DraftStatusPipelineProps>(({ stages, value, onValueChange, className, label, ...props }, ref) => {
  const total = stages.reduce((a, s) => a + s.count, 0);
  return (
    <div ref={ref} role="group" aria-label={label ?? "Content pipeline"} className={cn("box-border grid w-full gap-2", className)} {...props}>
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
        {stages.map((s, i) => <span key={s.id} className={cn("h-full", ["bg-muted-foreground", "bg-warning", "bg-primary", "bg-success"][i % 4])} style={{ width: total ? `${(s.count / total) * 100}%` : 0 }} />)}
      </div>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(stages.length, 1)}, minmax(0, 1fr))` }}>
        {stages.map((s) => (
          <button key={s.id} type="button" aria-pressed={value === s.id} onClick={() => onValueChange?.(s.id)} className={cn("box-border grid appearance-none gap-0.5 rounded-lg border bg-card px-3 py-2 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === s.id ? "border-primary" : "border-border")}>
            <span className="text-xs text-muted-foreground">{s.label}</span>
            <span className="text-lg font-semibold tabular-nums text-foreground">{s.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
});
DraftStatusPipeline.displayName = "DraftStatusPipeline";
