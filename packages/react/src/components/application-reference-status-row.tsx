"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ApplicationReferenceStatusRowProps extends Base {
  /** Reference text, shown as given. */
  reference: string;
  status: "received" | "underReview" | "decided" | "withdrawn";
}

/** Application reference and status row. Says Received, Under review, Decided or Withdrawn. */
export const ApplicationReferenceStatusRow = React.forwardRef<HTMLDivElement, ApplicationReferenceStatusRowProps>(({ reference, status, className, label, ...props }, ref) => {
  const names = { received: "Received", underReview: "Under review", decided: "Decided", withdrawn: "Withdrawn" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Application"}</p>
        <p className="m-0 break-words font-mono text-sm font-semibold text-foreground">{reference}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", status === "decided" ? "bg-success/15" : status === "underReview" ? "bg-primary/10" : status === "received" ? "bg-warning/20" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
ApplicationReferenceStatusRow.displayName = "ApplicationReferenceStatusRow";
