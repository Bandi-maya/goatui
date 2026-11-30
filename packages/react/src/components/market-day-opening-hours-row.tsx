"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MarketDayOpeningHoursRowProps extends Base {
  /** Day name, for example "Saturday". */
  day: string;
  /** Hours text, for example "8 am to 1 pm". */
  hours: string;
  /** True when the market is open today. */
  today?: boolean;
}

/** Market day opening hours row. Says Today on the current day. */
export const MarketDayOpeningHoursRow = React.forwardRef<HTMLDivElement, MarketDayOpeningHoursRowProps>(({ day, hours, today, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? day}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{hours}</p>
      </div>
      {today && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">Open today</span>}
    </div>
  );
});
MarketDayOpeningHoursRow.displayName = "MarketDayOpeningHoursRow";
