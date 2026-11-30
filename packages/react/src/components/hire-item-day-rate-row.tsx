"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HireItemDayRateRowProps extends Base {
  item: string;
  /** Day rate text, for example "$38". */
  dayRate: string;
  /** Week rate text. */
  weekRate?: string;
}

/** Hire item day rate row. Shows the day rate and an optional week rate. */
export const HireItemDayRateRow = React.forwardRef<HTMLDivElement, HireItemDayRateRowProps>(({ item, dayRate, weekRate, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        {weekRate && <p className="m-0 text-xs tabular-nums text-muted-foreground">Week {weekRate}</p>}
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{dayRate} per day</span>
    </div>
  );
});
HireItemDayRateRow.displayName = "HireItemDayRateRow";
