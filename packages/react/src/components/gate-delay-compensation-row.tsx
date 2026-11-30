"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GateDelayCompensationRowProps extends Base {
  /** Delay text. */
  delay: string;
  status: "eligible" | "notEligible" | "checking";
}

/** Delay compensation row. Says Eligible, Not eligible or Checking. */
export const GateDelayCompensationRow = React.forwardRef<HTMLDivElement, GateDelayCompensationRowProps>(({ delay, status, className, label, ...props }, ref) => {
  const names = { eligible: "Eligible", notEligible: "Not eligible", checking: "Checking" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Delay"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{delay}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", status === "eligible" ? "bg-success/15" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
GateDelayCompensationRow.displayName = "GateDelayCompensationRow";
