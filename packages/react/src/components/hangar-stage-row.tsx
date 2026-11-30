"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarStageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Training stages in order, for example Pre-solo, Solo, Cross-country, Test prep. */
  stages: string[];
  /** Current stage, from 0. */
  stageIndex: number;
  /** Hours flown in the current stage, from the parent. */
  hoursInStage?: number;
}

/** A training stage row. A vertical ladder of numbered stages, finished ones with a tick, the current one in a heavy outline, later ones dashed, each saying Done, Now or Next in words. A line names the stage and the hours in it (Stage 2 of 4, Solo, 6.5 h). Stages are props, nothing is signed off. */
const HangarStageRow = React.forwardRef<HTMLDivElement, HangarStageRowProps>(({ stages, stageIndex, hoursInStage, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol className="flex flex-col gap-1">
      {stages.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span aria-hidden className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-xs font-semibold", i < stageIndex ? "border-foreground bg-foreground text-background" : i === stageIndex ? "border-primary text-foreground" : "border-dashed border-border text-muted-foreground")}>{i < stageIndex ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i + 1}</span>
          <span className={cn("min-w-0 flex-1 text-sm text-foreground", i === stageIndex && "font-semibold")}>{s}</span>
          <span className="text-xs text-muted-foreground">{i < stageIndex ? "Done" : i === stageIndex ? "Now" : "Next"}</span>
        </li>
      ))}
    </ol>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">Stage {stageIndex + 1} of {stages.length}, {stages[stageIndex]}{hoursInStage !== undefined ? `, ${hoursInStage} h` : ""}</p>
  </div>
));
HangarStageRow.displayName = "HangarStageRow";

export { HangarStageRow };
