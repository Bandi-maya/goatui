"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CollectionFromBranchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  branch?: string;
  hours?: string;
  reference?: string;
  ready?: boolean;
}

/** Collection from branch row: a parcel waiting at a branch, its opening hours and whether it is ready to collect. */
export const CollectionFromBranchRow = React.forwardRef<HTMLDivElement, CollectionFromBranchRowProps>(function CollectionFromBranchRow(
  { className, branch = "Station Road branch", hours = "Mon to Sat, 9 AM to 5 PM", reference = "Parcel PO-55120", ready = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{branch}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{hours}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{reference}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", ready ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{ready ? "Ready to collect" : "On its way"}</span>
    </div>
  );
});
