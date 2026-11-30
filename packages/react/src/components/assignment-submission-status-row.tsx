"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AssignmentSubmissionStatusRowProps extends Base {
  assignment: string;
  status: "notStarted" | "submitted" | "graded" | "late";
  /** Grade text when graded, for example "18 of 20". */
  grade?: string;
}

/** Assignment submission status row. Says Not started, Submitted, Graded or Late. */
export const AssignmentSubmissionStatusRow = React.forwardRef<HTMLDivElement, AssignmentSubmissionStatusRowProps>(({ assignment, status, grade, className, label, ...props }, ref) => {
  const names = { notStarted: "Not started", submitted: "Submitted", graded: "Graded", late: "Late" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? assignment}</p>
        {status === "graded" && grade && <p className="m-0 text-xs tabular-nums text-muted-foreground">Grade {grade}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "graded" ? "bg-success/15" : status === "late" ? "bg-destructive/15" : status === "submitted" ? "bg-primary/10" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
AssignmentSubmissionStatusRow.displayName = "AssignmentSubmissionStatusRow";
