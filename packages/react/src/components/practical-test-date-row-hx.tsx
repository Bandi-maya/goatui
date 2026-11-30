"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PracticalTestDateRowPropsHx extends Base {
  /** Test date text. */
  date: string;
  /** Test centre. */
  centre?: string;
  /** Days until the test. Negative once it has passed. */
  daysTo: number;
}

/** Practical test date row. Says In N days, Today or Test date passed. */
export const PracticalTestDateRowHx = React.forwardRef<HTMLDivElement, PracticalTestDateRowPropsHx>(({ date, centre, daysTo, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? date}</p>
        {centre && <p className="m-0 break-words text-xs text-muted-foreground">{centre}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", daysTo < 0 ? "bg-muted" : daysTo <= 7 ? "bg-warning/20" : "bg-primary/10")}>{daysTo < 0 ? "Test date passed" : daysTo === 0 ? "Test today" : `In ${daysTo} ${daysTo === 1 ? "day" : "days"}`}</span>
    </div>
  );
});
PracticalTestDateRowHx.displayName = "PracticalTestDateRowHx";
