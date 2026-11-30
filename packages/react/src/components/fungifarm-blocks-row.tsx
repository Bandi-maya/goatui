"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmBlocksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grow block counts by stage. */
  stages: FungifarmStage[];
}

export interface FungifarmStage {
  id: string;
  /** Stage as written. */
  label: string;
  /** Blocks in the stage. */
  count: number;
}

/** A grow blocks row. One bar split into a segment for each stage, sized by its block count with the stage word under it, and a line in words (Blocks 24 total, Colonising 10, Fruiting 9, Resting 5). Counts are props from the desk, nothing is advised. */
const FungifarmBlocksRow = React.forwardRef<HTMLDivElement, FungifarmBlocksRowProps>(({ stages, className, ...props }, ref) => {
  const total = stages.reduce((a, s) => a + s.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-0.5">{stages.map((s, i) => (<li key={s.id} style={{ flexGrow: Math.max(s.count, 1) }} className="min-w-0 basis-0"><div className={cn("flex h-6 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i % 2 === 0 ? "bg-foreground text-card" : "bg-card text-foreground")}>{s.count}</div><p className="mt-1 truncate text-center text-xs font-semibold text-foreground">{s.label}</p></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Blocks ${total} total, ${stages.map((s) => `${s.label} ${s.count}`).join(", ")}`}</p>
    </div>
  );
});
FungifarmBlocksRow.displayName = "FungifarmBlocksRow";

export { FungifarmBlocksRow };
