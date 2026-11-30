"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MotDueDateRowProps extends Base {
  /** Due date text. */
  date: string;
  state: "valid" | "dueSoon" | "overdue";
}

/** MOT due date row. Says Valid, Due soon or Overdue. */
export const MotDueDateRow = React.forwardRef<HTMLDivElement, MotDueDateRowProps>(({ date, state, className, label, ...props }, ref) => {
  const names = { valid: "Valid", dueSoon: "Due soon", overdue: "Overdue" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "MOT due"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{date}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", state === "valid" ? "bg-success/15" : state === "dueSoon" ? "bg-warning/20" : "bg-destructive/15")}>{names[state]}</span>
    </div>
  );
});
MotDueDateRow.displayName = "MotDueDateRow";
