"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ConditionReportNoteRowProps extends Base {
  /** Lot title. */
  lot: string;
  grade: "excellent" | "good" | "fair" | "poor";
  /** The condition note. */
  note: string;
}

/** Condition report note. Grade in words with the note. */
export const ConditionReportNoteRow = React.forwardRef<HTMLDivElement, ConditionReportNoteRowProps>(({ lot, grade, note, className, label, ...props }, ref) => {
  const names = { excellent: "Excellent condition", good: "Good condition", fair: "Fair condition", poor: "Poor condition" } as const;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", grade === "excellent" ? "bg-success/15" : grade === "good" ? "bg-primary/10" : grade === "fair" ? "bg-warning/20" : "bg-destructive/15")}>{names[grade]}</span>
      </div>
      <p className="m-0 mt-0.5 break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
ConditionReportNoteRow.displayName = "ConditionReportNoteRow";
