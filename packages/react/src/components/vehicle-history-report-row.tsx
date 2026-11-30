"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VehicleHistoryReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** For example "Accidents reported". */
  label: string;
  result: "clear" | "review" | "unknown";
  detail?: string;
}

const WORD = { clear: "Clear", review: "Review", unknown: "Unknown" } as const;

/** One line of a vehicle history report. The result is a word. */
const VehicleHistoryReportRow = React.forwardRef<HTMLDivElement, VehicleHistoryReportRowProps>(({ label, result, detail, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <div className="min-w-0 flex-1"><span className="block text-sm font-medium">{label}</span>{detail ? <span className="text-xs text-muted-foreground">{detail}</span> : null}</div>
    <span className={cn("shrink-0 text-xs font-bold", result === "clear" ? "text-success" : result === "review" ? "text-warning" : "text-muted-foreground")}>{WORD[result]}</span>
  </div>
));
VehicleHistoryReportRow.displayName = "VehicleHistoryReportRow";

export { VehicleHistoryReportRow };
