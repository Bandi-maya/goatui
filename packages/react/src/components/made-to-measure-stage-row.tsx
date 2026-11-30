"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MadeToMeasureStageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Suit or garment name. */
  suit: string;
  /** Current stage, 1-based. */
  stage: number;
  /** Stage names in order. */
  stages?: string[];
  /** Estimate text, for example Ready for collection 14 Nov. */
  eta?: string;
}

const DEFAULT_STAGES = ["Measured", "Fabric chosen", "Cut", "First fitting", "Finishing", "Ready"];

/** A suit made to measure stage row. The suit, a numbered list of stages with a check for done, a filled square for current and an empty square for next, the stage in words (Stage 3 of 6, Cut) and an optional estimate. The stage comes from the parent. */
const MadeToMeasureStageRow = React.forwardRef<HTMLDivElement, MadeToMeasureStageRowProps>(({ suit, stage, stages = DEFAULT_STAGES, eta, className, ...props }, ref) => {
  const cur = Math.max(1, Math.min(stages.length, Math.round(stage)));
  const done = cur === stages.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", done ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{suit}</p><p role="status" className="text-xs font-semibold text-foreground">Stage {cur} of {stages.length}, {stages[cur - 1]}</p></div>
      <ol className="mt-2 flex flex-col gap-1">
        {stages.map((s, i) => {
          const state = i + 1 < cur ? "done" : i + 1 === cur ? "current" : "next";
          return (
            <li key={s} aria-current={state === "current" ? "step" : undefined} className="flex items-center gap-2 text-xs text-foreground">
              <span aria-hidden className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 border-foreground", state === "current" ? "bg-foreground text-card" : "bg-card")}>{state === "done" && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              <span className={cn(state === "current" ? "font-semibold" : state === "next" ? "text-muted-foreground" : "")}>{s}{state === "done" ? ", done" : ""}</span>
            </li>
          );
        })}
      </ol>
      {eta && <p className="mt-2 text-xs text-muted-foreground">{eta}</p>}
    </div>
  );
});
MadeToMeasureStageRow.displayName = "MadeToMeasureStageRow";

export { MadeToMeasureStageRow };
