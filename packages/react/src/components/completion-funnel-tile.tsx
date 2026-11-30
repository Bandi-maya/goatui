"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FunnelStage {
  /** Stage name, for example Started lesson 1. */
  label: string;
  /** Students who reached the stage. */
  count: number;
}

export interface CompletionFunnelTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Course name. */
  course: string;
  /** Stages in order. The first is the enrolled count. */
  stages: FunnelStage[];
}

/** A student completion funnel tile. One bar per stage, sized against the first stage, with the count and the share of enrolled students written next to it, and a line naming the finish rate. */
const CompletionFunnelTile = React.forwardRef<HTMLDivElement, CompletionFunnelTileProps>(({ course, stages, className, ...props }, ref) => {
  const first = stages[0]?.count || 1;
  const last = stages[stages.length - 1]?.count ?? 0;
  const pct = (n: number) => Math.round((n / first) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border-2 border-border bg-card p-4", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{course}</p>
      <ul className="mt-3 space-y-2">
        {stages.map((s, i) => (
          <li key={s.label}>
            <div className="flex items-baseline justify-between gap-2 text-xs"><span className="break-words text-foreground">{s.label}</span><span className="shrink-0 font-semibold tabular-nums text-foreground">{s.count} ({pct(s.count)}%)</span></div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md bg-foreground transition-[width] duration-200 ease-out", i === stages.length - 1 && "opacity-70")} style={{ width: `${Math.max(2, pct(s.count))}%` }} /></div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-semibold text-foreground">{pct(last)}% of enrolled students finish</p>
    </div>
  );
});
CompletionFunnelTile.displayName = "CompletionFunnelTile";

export { CompletionFunnelTile };
