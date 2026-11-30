"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SiblingDiscountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  sibling?: string;
  discount?: string;
  applied?: boolean;
}

/** Sibling discount row: the discount for a second child, the amount and whether it has been applied to the fee. */
export const SiblingDiscountRow = React.forwardRef<HTMLDivElement, SiblingDiscountRowProps>(function SiblingDiscountRow(
  { className, sibling = "Second child, Diya", discount = "10 percent off the lower fee", applied = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{sibling}</p>
        <p className="break-words text-xs text-muted-foreground">{discount}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", applied ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{applied ? "Applied" : "Not applied"}</span>
    </div>
  );
});
