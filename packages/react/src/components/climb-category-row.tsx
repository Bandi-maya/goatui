"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ClimbCategory = "4" | "3" | "2" | "1" | "HC";

export interface ClimbCategoryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  lengthKm?: number;
  gradientPct?: number;
  category?: ClimbCategory;
}

const TONE: Record<ClimbCategory, string> = {
  "4": "bg-muted text-muted-foreground",
  "3": "bg-success/10 text-success",
  "2": "bg-warning/10 text-warning",
  "1": "bg-destructive/10 text-destructive",
  HC: "bg-destructive text-destructive-foreground",
};

/** Climb category row: a named climb with length, average gradient and category chip. */
export const ClimbCategoryRow = React.forwardRef<HTMLDivElement, ClimbCategoryRowProps>(function ClimbCategoryRow(
  { className, name = "Ghat Road to the lighthouse", lengthKm = 4.8, gradientPct = 6.2, category = "3", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className={cn("w-9 shrink-0 rounded-md py-0.5 text-center text-[10px] font-bold", TONE[category])}>{category === "HC" ? "HC" : `Cat ${category}`}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{lengthKm} km at {gradientPct}% average</p>
      </div>
    </div>
  );
});
