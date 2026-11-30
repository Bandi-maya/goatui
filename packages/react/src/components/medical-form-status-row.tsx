"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MedicalFormStatusRowProps extends Base {
  status: "complete" | "incomplete" | "notStarted";
  /** Child name. */
  child?: string;
}

/** Medical form status row. Says Form complete, Form incomplete or Not started. */
export const MedicalFormStatusRow = React.forwardRef<HTMLDivElement, MedicalFormStatusRowProps>(({ status, child, className, label, ...props }, ref) => {
  const names = { complete: "Form complete", incomplete: "Form incomplete", notStarted: "Not started" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Medical form"}</p>
        {child && <p className="m-0 break-words text-xs text-muted-foreground">{child}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", status === "complete" ? "bg-success/15" : status === "incomplete" ? "bg-warning/20" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
MedicalFormStatusRow.displayName = "MedicalFormStatusRow";
