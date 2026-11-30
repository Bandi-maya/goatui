"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DailyActivityPlanRowProps extends Base {
  day: string;
  activities: { time: string; name: string }[];
}

/** Daily activity plan row. Lists each activity with its time. */
export const DailyActivityPlanRow = React.forwardRef<HTMLDivElement, DailyActivityPlanRowProps>(({ day, activities, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-sm font-semibold text-foreground">{label ?? day}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {activities.map((a) => <li key={a.time + a.name} className="flex items-center gap-3 py-1"><span className="w-16 shrink-0 text-xs tabular-nums text-muted-foreground">{a.time}</span><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{a.name}</span></li>)}
      </ul>
    </div>
  );
});
DailyActivityPlanRow.displayName = "DailyActivityPlanRow";
