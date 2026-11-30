"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuorumStatusTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  present?: number;
  required?: number;
  totalMembers?: number;
}

/** Quorum status tile: members present against the number needed to hold a valid vote. */
export const QuorumStatusTile = React.forwardRef<HTMLDivElement, QuorumStatusTileProps>(function QuorumStatusTile(
  { className, present = 6, required = 5, totalMembers = 9, ...props }, ref
) {
  const met = present >= required;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-medium text-muted-foreground">Quorum</p>
        <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-medium", met ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>{met ? "Quorum met" : `${required - present} more needed`}</span>
      </div>
      <p className="text-xl font-semibold tabular-nums text-foreground">{present}<span className="text-sm font-normal text-muted-foreground"> of {totalMembers} present</span></p>
      <div className="mt-2 flex gap-1" role="img" aria-label={`${present} of ${totalMembers} present, ${required} needed`}>
        {Array.from({ length: totalMembers }, (_, i) => (
          <div key={i} className={cn("h-1.5 flex-1 rounded-full", i < present ? (met ? "bg-success" : "bg-primary") : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{required} needed to vote</p>
    </div>
  );
});
