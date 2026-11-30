"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClosureReopeningStatusRowProps extends Base {
  status: "closed" | "reopening" | "reopened";
  /** Time text. */
  time?: string;
}

/** Reopening status row. Says Closed, Reopening or Reopened. */
export const ClosureReopeningStatusRow = React.forwardRef<HTMLDivElement, ClosureReopeningStatusRowProps>(({ status, time, className, label, ...props }, ref) => {
  const names = { closed: "Closed", reopening: "Reopening", reopened: "Reopened" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Road status"}</p>
        {time && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{time}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", status === "reopened" ? "bg-success/15" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
ClosureReopeningStatusRow.displayName = "ClosureReopeningStatusRow";
