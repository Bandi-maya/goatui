"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineRipeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item as written, for example Pears. */
  item: string;
  /** Stage the stall marked, from 0. */
  stage: number;
  /** Stage names in order. Defaults to Green, Turning, Ripe, Soft, Past. */
  stages?: string[];
}

const DEFAULT = ["Green", "Turning", "Ripe", "Soft", "Past"];

/** A ripeness stage row. A step for each stage with the marked one filled and the last stage drawn dashed, and a line in words (Pears, stage 3 of 5, Ripe). The stage is a prop from the stall, nothing is advised. */
const ProducelineRipeRow = React.forwardRef<HTMLDivElement, ProducelineRipeRowProps>(({ item, stage, stages = DEFAULT, className, ...props }, ref) => {
  const s = Math.min(Math.max(stage, 0), stages.length - 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{stages.map((n, i) => (<span key={n} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i <= s ? "bg-foreground" : "bg-card", i === stages.length - 1 && "border-dashed")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${item}, stage ${s + 1} of ${stages.length}, ${stages[s]}`}</p>
    </div>
  );
});
ProducelineRipeRow.displayName = "ProducelineRipeRow";

export { ProducelineRipeRow };
