"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FittingAdjustmentRowProps extends Base {
  /** Body area or pattern piece, for example "Bust". */
  area: string;
  /** Change in the unit. Positive adds, negative removes, zero means no change. */
  change: number;
  /** Unit text, default "cm". */
  unit?: string;
  note?: string;
}

/** Fitting adjustment row. The change is written as Add, Remove or No change. */
export const FittingAdjustmentRow = React.forwardRef<HTMLDivElement, FittingAdjustmentRowProps>(({ area, change, unit = "cm", note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? area}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{change === 0 ? "No change" : `${change > 0 ? "Add" : "Remove"} ${Math.abs(change)} ${unit}`}</p>
  </div>
));
FittingAdjustmentRow.displayName = "FittingAdjustmentRow";
