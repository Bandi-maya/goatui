"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FridgeShelfAssignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  shelf?: string;
  owner?: string;
  assigned?: boolean;
}

/** Fridge shelf assignment row: a fridge shelf with who has it and whether it is assigned or free. */
export const FridgeShelfAssignmentRow = React.forwardRef<HTMLDivElement, FridgeShelfAssignmentRowProps>(function FridgeShelfAssignmentRow(
  { className, shelf = "Middle shelf, left", owner = "Meera, room 4", assigned = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{shelf}</p>
        <p className="break-words text-xs text-muted-foreground">{owner}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", assigned ? "border-primary/40 bg-primary/10 text-primary" : "border-success/40 bg-success/10 text-success")}>{assigned ? "Assigned" : "Free"}</span>
    </div>
  );
});
