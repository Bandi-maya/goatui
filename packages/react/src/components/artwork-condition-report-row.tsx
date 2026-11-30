"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArtworkConditionReportRowProps extends Base {
  condition: "excellent" | "good" | "fair";
  /** Report date text. */
  reportDate: string;
}

/** Condition report row. Says Excellent condition, Good condition or Fair condition. */
export const ArtworkConditionReportRow = React.forwardRef<HTMLDivElement, ArtworkConditionReportRowProps>(({ condition, reportDate, className, label, ...props }, ref) => {
  const names = { excellent: "Excellent condition", good: "Good condition", fair: "Fair condition" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Condition report"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{reportDate}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", condition === "excellent" ? "bg-success/15" : condition === "good" ? "bg-primary/10" : "bg-warning/20")}>{names[condition]}</span>
    </div>
  );
});
ArtworkConditionReportRow.displayName = "ArtworkConditionReportRow";
