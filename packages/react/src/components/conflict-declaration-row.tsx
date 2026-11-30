"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConflictDeclarationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  director?: string;
  declaration?: string;
  recused?: boolean;
}

/** Conflict of interest declaration row: a director's declared interest and whether they stepped out of the vote. */
export const ConflictDeclarationRow = React.forwardRef<HTMLDivElement, ConflictDeclarationRowProps>(function ConflictDeclarationRow(
  { className, director = "Meera Pillai", declaration = "Family member is a director of the proposed catering vendor", recused = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{director}</p>
        <p className="break-words text-xs text-muted-foreground">{declaration}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", recused ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>{recused ? "Recused" : "Voting"}</span>
    </div>
  );
});
