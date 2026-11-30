"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MaterialHaveNeedRowProps extends Base {
  item: string;
  have: number;
  need: number;
  unit?: string;
}

/** Project material row: how many you have against how many you need, in words. */
export const MaterialHaveNeedRow = React.forwardRef<HTMLDivElement, MaterialHaveNeedRowProps>(({ item, have, need, unit, className, label, ...props }, ref) => {
  const short = Math.max(0, need - have);
  const u = unit ? ` ${unit}` : "";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Have {have}, need {need}{u}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", short > 0 ? "bg-warning/20" : "bg-success/15")}>{short > 0 ? `Buy ${short}` : "Enough"}</span>
    </div>
  );
});
MaterialHaveNeedRow.displayName = "MaterialHaveNeedRow";
