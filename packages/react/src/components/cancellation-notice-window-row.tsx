"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CancellationNoticeWindowRowProps extends Base {
  /** Notice the school needs, in hours. */
  noticeHours: number;
  /** Hours until the lesson. */
  hoursToLesson: number;
}

/** Cancellation notice window row. Says Free to cancel or Late cancellation fee may apply. */
export const CancellationNoticeWindowRow = React.forwardRef<HTMLDivElement, CancellationNoticeWindowRowProps>(({ noticeHours, hoursToLesson, className, label, ...props }, ref) => {
  const free = hoursToLesson >= noticeHours;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Cancellation"}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{noticeHours} hours notice needed</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", free ? "bg-success/15" : "bg-warning/20")}>{free ? "Free to cancel" : "Late cancellation fee may apply"}</span>
    </div>
  );
});
CancellationNoticeWindowRow.displayName = "CancellationNoticeWindowRow";
