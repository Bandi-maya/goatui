"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ScoreHistorySparkRowProps extends Base {
  name: string;
  /** Score after each round. */
  history: number[];
}

/** Player row with a small line of scores per round and the latest and best written out. */
export const ScoreHistorySparkRow = React.forwardRef<HTMLDivElement, ScoreHistorySparkRowProps>(({ name, history, className, label, ...props }, ref) => {
  const max = Math.max(1, ...history); const min = Math.min(0, ...history); const span = Math.max(1, max - min);
  const pts = history.map((v, i) => `${history.length > 1 ? (i / (history.length - 1)) * 100 : 50},${28 - ((v - min) / span) * 24}`).join(" ");
  const last = history.length ? history[history.length - 1] : 0;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="w-20 shrink-0 truncate text-sm font-semibold text-foreground">{label ?? name}</span>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" role="img" aria-label={`${name} scores by round: ${history.join(", ")}`} className="h-8 w-0 min-w-0 flex-1"><polyline points={pts} fill="none" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="stroke-primary" /></svg>
      <span className="w-16 shrink-0 text-right text-xs tabular-nums text-muted-foreground">Now {last}</span>
    </div>
  );
});
ScoreHistorySparkRow.displayName = "ScoreHistorySparkRow";
