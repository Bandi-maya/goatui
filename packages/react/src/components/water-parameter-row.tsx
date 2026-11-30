"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WaterParameterRowProps extends Base {
  /** Parameter name, for example "Ammonia". */
  name: string;
  value: number;
  /** Unit text, for example "ppm". Leave out for pH. */
  unit?: string;
  /** Safe range for this tank. */
  min: number;
  max: number;
}

/** Water test reading. Says In range, Too low or Too high in words. */
export const WaterParameterRow = React.forwardRef<HTMLDivElement, WaterParameterRowProps>(({ name, value, unit, min, max, className, label, ...props }, ref) => {
  const state = value < min ? "Too low" : value > max ? "Too high" : "In range";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Safe {min} to {max}{unit ? ` ${unit}` : ""}</p>
      </div>
      <p className="m-0 shrink-0 text-base font-bold tabular-nums text-foreground">{value}{unit ? ` ${unit}` : ""}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", state === "In range" ? "bg-success/15" : "bg-destructive/15")}>{state}</span>
    </div>
  );
});
WaterParameterRow.displayName = "WaterParameterRow";
