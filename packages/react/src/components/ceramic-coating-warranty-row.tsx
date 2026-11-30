"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CeramicCoatingWarrantyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  coating?: string;
  covers?: string;
  years?: number;
  yearsLeft?: number;
}

/** Ceramic coating warranty row: the coating product, what the warranty covers and how many years are left. */
export const CeramicCoatingWarrantyRow = React.forwardRef<HTMLDivElement, CeramicCoatingWarrantyRowProps>(function CeramicCoatingWarrantyRow(
  { className, coating = "Nine hardness ceramic coating", covers = "Gloss, water beading and chemical stains", years = 5, yearsLeft = 5, ...props }, ref
) {
  const expired = yearsLeft <= 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{coating}</p>
        <p className="break-words text-xs text-muted-foreground">{covers}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{years} year warranty</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", expired ? "border-destructive/40 bg-destructive/10 text-destructive" : yearsLeft <= 1 ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success")}>{expired ? "Expired" : `${yearsLeft} ${yearsLeft === 1 ? "year" : "years"} left`}</span>
    </div>
  );
});
