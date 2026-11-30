"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BinDayRowPropsHx extends Base {
  /** Collection day text, for example "Thursday". */
  day: string;
  /** Bins collected that day. */
  bins: string[];
}

/** Bin day row. Shows the day and the bins. */
export const BinDayRowHx = React.forwardRef<HTMLDivElement, BinDayRowPropsHx>(({ day, bins, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Bin day"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{bins.join(", ")}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{day}</span>
    </div>
  );
});
BinDayRowHx.displayName = "BinDayRowHx";
