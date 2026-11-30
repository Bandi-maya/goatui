"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WorkshopBayStatusRowProps extends Base {
  stage: "waiting" | "inBay" | "finished";
  /** Job text, for example "Brake pads". */
  job?: string;
}

/** Workshop bay status row. Says Waiting, In the bay or Work finished. */
export const WorkshopBayStatusRow = React.forwardRef<HTMLDivElement, WorkshopBayStatusRowProps>(({ stage, job, className, label, ...props }, ref) => {
  const names = { waiting: "Waiting", inBay: "In the bay", finished: "Work finished" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Your car"}</p>
        {job && <p className="m-0 break-words text-xs text-muted-foreground">{job}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", stage === "finished" ? "bg-success/15" : stage === "inBay" ? "bg-primary/10" : "bg-muted")}>{names[stage]}</span>
    </div>
  );
});
WorkshopBayStatusRow.displayName = "WorkshopBayStatusRow";
