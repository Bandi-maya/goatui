"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CourseRefundWindowRowProps extends Base {
  /** Days left in the refund window. Negative once closed. */
  daysLeft: number;
}

/** Course refund window row. Says Refund window open N days or Refund window closed. */
export const CourseRefundWindowRow = React.forwardRef<HTMLDivElement, CourseRefundWindowRowProps>(({ daysLeft, className, label, ...props }, ref) => {
  const text = daysLeft < 0 ? "Refund window closed" : daysLeft === 0 ? "Last day for refunds" : `Refund window open ${daysLeft} ${daysLeft === 1 ? "more day" : "more days"}`;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 text-sm font-semibold text-foreground">{label ?? "Refund window"}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", daysLeft < 0 ? "bg-muted" : daysLeft <= 3 ? "bg-warning/20" : "bg-success/15")}>{text}</span>
    </div>
  );
});
CourseRefundWindowRow.displayName = "CourseRefundWindowRow";
