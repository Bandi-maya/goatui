"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RepertoireStage = "learning" | "polishing" | "performance-ready" | "memorized";

export interface RepertoireProgressRowProps extends React.HTMLAttributes<HTMLDivElement> {
  piece?: string;
  composer?: string;
  stage?: RepertoireStage;
  /** 0-100 mastery. */
  progress?: number;
}

const STAGE_LABEL: Record<RepertoireStage, string> = {
  learning: "Learning",
  polishing: "Polishing",
  "performance-ready": "Performance ready",
  memorized: "Memorized",
};

/** Repertoire progress row: piece, stage chip and mastery bar. */
export const RepertoireProgressRow = React.forwardRef<HTMLDivElement, RepertoireProgressRowProps>(function RepertoireProgressRow(
  { className, piece = "Clair de lune", composer = "Debussy", stage = "polishing", progress = 72, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{piece}</p>
          <p className="break-words text-xs text-muted-foreground">{composer}</p>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{STAGE_LABEL[stage]}</span>
      </div>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`${piece} mastery: ${progress}%`} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${Math.min(100, progress)}%` }} />
      </div>
    </div>
  );
});
