"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClosureNoiseWorksHoursRowProps extends Base {
  /** Hours text, for example "7 am to 6 pm". */
  hours: string;
  /** Days text. */
  days?: string;
}

/** Noise and works hours row. */
export const ClosureNoiseWorksHoursRow = React.forwardRef<HTMLDivElement, ClosureNoiseWorksHoursRowProps>(({ hours, days, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Works hours"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{hours}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{days ?? "Daily"}</span>
    </div>
  );
});
ClosureNoiseWorksHoursRow.displayName = "ClosureNoiseWorksHoursRow";
