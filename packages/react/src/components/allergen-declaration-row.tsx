"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type AllergenStatus = "contains" | "may-contain" | "free";

export interface AllergenDeclarationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  allergen?: string;
  status?: AllergenStatus;
  note?: string;
}

const LABEL: Record<AllergenStatus, string> = { contains: "Contains", "may-contain": "May contain", free: "Free from" };
const TONE: Record<AllergenStatus, string> = {
  contains: "border-destructive/40 bg-destructive/10 text-destructive",
  "may-contain": "border-warning/40 bg-warning/10 text-warning",
  free: "border-success/40 bg-success/10 text-success",
};

/** Allergen declaration row: one allergen and whether this cake contains it, may contain it, or is free from it. */
export const AllergenDeclarationRow = React.forwardRef<HTMLDivElement, AllergenDeclarationRowProps>(function AllergenDeclarationRow(
  { className, allergen = "Tree nuts", status = "may-contain", note = "Made in a kitchen that handles almonds", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{allergen}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[status])}>{LABEL[status]}</span>
    </div>
  );
});
