"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampWeekAgeGroupRowProps extends Base {
  /** Camp week text, for example "Week 3, Jul 14 to 18". */
  week: string;
  /** Age group text, for example "Ages 6 to 8". */
  ageGroup: string;
}

/** Camp week and age group row. */
export const CampWeekAgeGroupRow = React.forwardRef<HTMLDivElement, CampWeekAgeGroupRowProps>(({ week, ageGroup, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Camp week"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{week}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{ageGroup}</span>
    </div>
  );
});
CampWeekAgeGroupRow.displayName = "CampWeekAgeGroupRow";
