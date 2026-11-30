"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveGuideRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Divers booked on the boat group. */
  divers: number;
  /** Guides leading the group. */
  guides: number;
  /** Most divers per guide, set by the operator. */
  maxPerGuide: number;
}

/** A group and guide ratio row. A grid of cells, a G cell for each guide and a solid cell for each diver, then the ratio in words (6 divers, 1 guide, 1 to 6) and the operator's limit. When the ratio is over the limit it says Over the operator limit and takes a dashed warning frame. Counts are props. */
const DiveGuideRow = React.forwardRef<HTMLDivElement, DiveGuideRowProps>(({ divers, guides, maxPerGuide, className, ...props }, ref) => {
  const ratio = guides > 0 ? Math.ceil(divers / guides) : divers;
  const over = guides === 0 || ratio > maxPerGuide;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-dashed border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: guides }, (_, i) => <span key={`g${i}`} className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-primary text-xs font-semibold text-foreground">G</span>)}{Array.from({ length: divers }, (_, i) => <span key={`d${i}`} className="h-6 w-6 rounded-md border-2 border-foreground bg-foreground" />)}</div>
      <p role="status" className="mt-2 text-sm font-semibold text-foreground">{divers} {divers === 1 ? "diver" : "divers"}, {guides} {guides === 1 ? "guide" : "guides"}{guides > 0 ? `, 1 to ${ratio}` : ""}</p>
      <p className="text-xs text-muted-foreground">Operator limit 1 to {maxPerGuide}{over ? ", Over the operator limit" : ""}</p>
    </div>
  );
});
DiveGuideRow.displayName = "DiveGuideRow";

export { DiveGuideRow };
