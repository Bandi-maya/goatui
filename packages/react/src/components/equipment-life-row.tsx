"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EquipmentLifeRowProps extends Base {
  item: string;
  /** Age in months. */
  ageMonths: number;
  /** Expected life in months. */
  lifeMonths: number;
}

/** Equipment life row. Says how many months are left, or Replace now. */
export const EquipmentLifeRow = React.forwardRef<HTMLDivElement, EquipmentLifeRowProps>(({ item, ageMonths, lifeMonths, className, label, ...props }, ref) => {
  const left = lifeMonths - ageMonths;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{ageMonths} of {lifeMonths} months used</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", left <= 0 ? "bg-destructive/15" : left <= 2 ? "bg-warning/20" : "bg-muted")}>{left <= 0 ? "Replace now" : `${left} ${left === 1 ? "month" : "months"} left`}</span>
    </div>
  );
});
EquipmentLifeRow.displayName = "EquipmentLifeRow";
