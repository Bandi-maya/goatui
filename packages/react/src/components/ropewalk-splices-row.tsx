"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkSplicesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Eye splices made. */
  made: number;
  /** Eye splices ordered. */
  ordered: number;
}


/** An eye splices row. A big made over ordered figure with a bar of joined blocks under it, solid for each splice made, and a line in words (Splices 7 of 10 made). Counts are props from the yard, display only, nothing is advised. */
const RopewalkSplicesRow = React.forwardRef<HTMLDivElement, RopewalkSplicesRowProps>(({ made, ordered, className, ...props }, ref) => {
  const total = Math.min(ordered, 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-foreground">
        <p className="text-2xl font-bold tabular-nums">{made}<span className="text-base font-semibold">{` / ${ordered}`}</span></p>
        <ol className="mt-1 flex h-4 overflow-hidden rounded-md border-2 border-foreground">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-full flex-1 border-r border-foreground last:border-r-0", i < made ? "bg-foreground" : "bg-card")} />))}</ol>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Splices ${made} of ${ordered} made`}</p>
    </div>
  );
});
RopewalkSplicesRow.displayName = "RopewalkSplicesRow";

export { RopewalkSplicesRow };
