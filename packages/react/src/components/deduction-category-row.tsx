"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeductionCategoryRowProps extends Base {
  category: string;
  /** Amount text, for example "$1,240". */
  amount: string;
  status: "claimed" | "review" | "disallowed";
}

/** Deduction category row. Says Claimed, Needs review or Not allowed. */
export const DeductionCategoryRow = React.forwardRef<HTMLDivElement, DeductionCategoryRowProps>(({ category, amount, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? category}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{amount}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "claimed" ? "bg-success/15" : status === "review" ? "bg-warning/20" : "bg-destructive/15")}>{status === "claimed" ? "Claimed" : status === "review" ? "Needs review" : "Not allowed"}</span>
    </div>
  );
});
DeductionCategoryRow.displayName = "DeductionCategoryRow";
