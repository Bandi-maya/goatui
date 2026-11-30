"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SeasonalProduceAvailabilityRowProps extends Base {
  produce: string;
  /** Season text, for example "Jun to Sep". */
  season: string;
  status: "inSeason" | "earlyCrop" | "ended";
}

/** Seasonal produce row. Says In season, Early crop or Season ended. */
export const SeasonalProduceAvailabilityRow = React.forwardRef<HTMLDivElement, SeasonalProduceAvailabilityRowProps>(({ produce, season, status, className, label, ...props }, ref) => {
  const names = { inSeason: "In season", earlyCrop: "Early crop", ended: "Season ended" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? produce}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{season}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "inSeason" ? "bg-success/15" : status === "earlyCrop" ? "bg-warning/20" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
SeasonalProduceAvailabilityRow.displayName = "SeasonalProduceAvailabilityRow";
