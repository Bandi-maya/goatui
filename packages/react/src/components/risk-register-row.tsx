"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RiskSeverity = "low" | "medium" | "high" | "critical";

export interface RiskRegisterRowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  severity?: RiskSeverity;
  /** 1-5 chance the risk materializes. */
  likelihood?: 1 | 2 | 3 | 4 | 5;
  owner?: string;
  mitigation?: string;
}

const SEVERITY_CLS: Record<RiskSeverity, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-warning/15 text-warning",
  high: "bg-destructive/15 text-destructive",
  critical: "bg-destructive text-destructive-foreground",
};

/** Risk register row: severity chip, likelihood dots, owner and mitigation. */
export const RiskRegisterRow = React.forwardRef<HTMLDivElement, RiskRegisterRowProps>(function RiskRegisterRow(
  { className, title = "Payment provider API deprecation", severity = "high", likelihood = 3, owner = "Bandi", mitigation = "Migrate to v2 endpoints before March", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className={cn("mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", SEVERITY_CLS[severity])}>
        {severity}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        <p className="mt-0.5 break-words text-xs text-muted-foreground">
          {mitigation} · Owner: {owner}
        </p>
      </div>
      <span className="flex shrink-0 items-center gap-0.5 pt-1" role="img" aria-label={`Likelihood ${likelihood} of 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn("size-1.5 rounded-full", i <= likelihood ? "bg-foreground" : "bg-muted")} />
        ))}
      </span>
    </div>
  );
});
