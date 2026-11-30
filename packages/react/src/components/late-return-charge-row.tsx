"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LateReturnChargeRowProps extends Base {
  /** Hours late. Zero or less means on time. */
  hoursLate: number;
  /** Charge text, for example "$19". */
  charge?: string;
}

/** Late return charge row. Says Returned on time or N hours late with the charge. */
export const LateReturnChargeRow = React.forwardRef<HTMLDivElement, LateReturnChargeRowProps>(({ hoursLate, charge, className, label, ...props }, ref) => {
  const late = hoursLate > 0;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Return"}</p>
        {late && charge && <p className="m-0 text-xs tabular-nums text-muted-foreground">Late charge {charge}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", late ? "bg-warning/20" : "bg-success/15")}>{late ? `${hoursLate} ${hoursLate === 1 ? "hour" : "hours"} late` : "Returned on time"}</span>
    </div>
  );
});
LateReturnChargeRow.displayName = "LateReturnChargeRow";
