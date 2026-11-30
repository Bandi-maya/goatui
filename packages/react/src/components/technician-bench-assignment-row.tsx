"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TechnicianBenchAssignmentRowProps extends Base {
  technician: string;
  /** Bench text, for example "Bench 3". */
  bench: string;
  status: "waiting" | "working" | "done";
}

/** Technician bench assignment row. Says Waiting, Working or Done. */
export const TechnicianBenchAssignmentRow = React.forwardRef<HTMLDivElement, TechnicianBenchAssignmentRowProps>(({ technician, bench, status, className, label, ...props }, ref) => {
  const names = { waiting: "Waiting", working: "Working", done: "Done" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? technician}</p>
        <p className="m-0 text-xs text-muted-foreground">{bench}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "done" ? "bg-success/15" : status === "working" ? "bg-primary/10" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
TechnicianBenchAssignmentRow.displayName = "TechnicianBenchAssignmentRow";
