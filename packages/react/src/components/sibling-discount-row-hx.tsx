"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SiblingDiscountRowPropsHx extends Base {
  /** Discount text, for example "10% off". */
  discount: string;
  /** Number of siblings registered. */
  siblings: number;
  applied: boolean;
}

/** Sibling discount row. Says Discount applied or Not applied. */
export const SiblingDiscountRowHx = React.forwardRef<HTMLDivElement, SiblingDiscountRowPropsHx>(({ discount, siblings, applied, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `Sibling discount ${discount}`}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{siblings} {siblings === 1 ? "child" : "children"} registered</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", applied ? "bg-success/15" : "bg-muted")}>{applied ? "Discount applied" : "Not applied"}</span>
    </div>
  );
});
SiblingDiscountRowHx.displayName = "SiblingDiscountRowHx";
