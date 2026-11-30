"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ForgeHeatStageRowProps extends Base {
  stage: "cold" | "warming" | "working" | "cooling";
}

/** Heat stage row. Says Cold, Warming, Working heat or Cooling. */
export const ForgeHeatStageRow = React.forwardRef<HTMLDivElement, ForgeHeatStageRowProps>(({ stage, className, label, ...props }, ref) => {
  const names = { cold: "Cold", warming: "Warming", working: "Working heat", cooling: "Cooling" };
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Heat"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{"Forge heat"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", stage === "working" ? "bg-success/15" : "bg-muted")}>{names[stage]}</span>
    </div>
  );
});
ForgeHeatStageRow.displayName = "ForgeHeatStageRow";
