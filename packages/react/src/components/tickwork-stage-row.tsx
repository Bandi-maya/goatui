"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkStage {
  id: string;
  /** Stage as written, for example Cleaning. */
  name: string;
}

export interface TickworkStageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bench stages in order. */
  stages: TickworkStage[];
  /** Id of the stage the watch is at, left out before the work starts. */
  current?: string;
  /** True once every stage is done. */
  finished?: boolean;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bench stages row. The stages in order, a tick for each done, a ring on the current one and a dashed outline for those to come, and a line in words (Stage 3 of 5, Regulating, or Not started, 5 stages, or All 5 stages done). Stages are props from the bench, nothing is timed. */
const TickworkStageRow = React.forwardRef<HTMLDivElement, TickworkStageRowProps>(({ stages, current, finished, className, ...props }, ref) => {
  const idx = finished ? stages.length : stages.findIndex((s) => s.id === current);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex flex-col gap-1">
        {stages.map((s, i) => { const done = i < idx; const now = i === idx; return (
          <li key={s.id} aria-current={now ? "step" : undefined} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", done ? "border-foreground" : now ? "border-foreground ring-2 ring-ring ring-offset-2 ring-offset-card" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{i + 1}. {s.name}</span><span className="inline-flex items-center gap-1 font-semibold">{done ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Done</> : now ? "Now" : "To come"}</span></li>); })}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{finished ? `All ${plural(stages.length, "stage")} done` : idx < 0 ? `Not started, ${plural(stages.length, "stage")}` : `Stage ${idx + 1} of ${stages.length}, ${stages[idx].name}`}</p>
    </div>
  );
});
TickworkStageRow.displayName = "TickworkStageRow";

export { TickworkStageRow };
