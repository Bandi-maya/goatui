"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MealsAndSnacksPlanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  meal?: string;
  menu?: string;
  provided?: boolean;
}

/** Meals and snacks plan row: a meal time with what is on the menu and whether the nursery provides it. */
export const MealsAndSnacksPlanRow = React.forwardRef<HTMLDivElement, MealsAndSnacksPlanRowProps>(function MealsAndSnacksPlanRow(
  { className, meal = "Lunch, 12:00 PM", menu = "Vegetable pasta and fruit", provided = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{meal}</p>
        <p className="break-words text-xs text-muted-foreground">{menu}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", provided ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{provided ? "Provided" : "From home"}</span>
    </div>
  );
});
