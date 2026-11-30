"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LearnerPermitStatusRowProps extends Base {
  /** Permit number text. */
  permitNumber: string;
  status: "valid" | "expiring" | "expired";
  /** Expiry date text. */
  expiresOn?: string;
}

/** Learner permit status row. Says Valid, Expiring soon or Expired. */
export const LearnerPermitStatusRow = React.forwardRef<HTMLDivElement, LearnerPermitStatusRowProps>(({ permitNumber, status, expiresOn, className, label, ...props }, ref) => {
  const names = { valid: "Valid", expiring: "Expiring soon", expired: "Expired" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? permitNumber}</p>
        {expiresOn && <p className="m-0 text-xs tabular-nums text-muted-foreground">Expires {expiresOn}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "valid" ? "bg-success/15" : status === "expiring" ? "bg-warning/20" : "bg-destructive/15")}>{names[status]}</span>
    </div>
  );
});
LearnerPermitStatusRow.displayName = "LearnerPermitStatusRow";
