"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export type DisruptionSeverity = "minor" | "major" | "suspended";

export interface ServiceDisruptionNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  routes?: string;
  message?: string;
  severity?: DisruptionSeverity;
}

const LABEL: Record<DisruptionSeverity, string> = { minor: "Minor delays", major: "Major delays", suspended: "Suspended" };
const TONE: Record<DisruptionSeverity, string> = {
  minor: "border-warning/40 bg-warning/10 text-warning",
  major: "border-destructive/40 bg-destructive/10 text-destructive",
  suspended: "border-destructive bg-destructive text-destructive-foreground",
};

/** Service disruption notice row: affected routes, what is happening and how bad it is. */
export const ServiceDisruptionNoticeRow = React.forwardRef<HTMLDivElement, ServiceDisruptionNoticeRowProps>(function ServiceDisruptionNoticeRow(
  { className, routes = "Routes 42 and 17", message = "Roadworks on Bridge Street. Buses are diverted via Canal Road and skip the Library stop.", severity = "major", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{routes}</p>
        <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold", TONE[severity])}>{LABEL[severity]}</span>
      </div>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">{message}</p>
    </div>
  );
});
