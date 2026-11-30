"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ReportSeverity = "low" | "medium" | "high" | "critical";
export interface ReportQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  /** What kind of content was reported. */
  kind: string;
  severity: ReportSeverity;
  /** How many people reported it. */
  reports: number;
  /** Age text, such as 12 min. */
  age: string;
  assignee?: string;
  onOpen?: () => void;
  onAssign?: () => void;
  onDismiss?: () => void;
}

const LEVEL: Record<ReportSeverity, number> = { low: 1, medium: 2, high: 3, critical: 4 };

/** A moderation queue row. Severity is four bars filled by level plus the word, so it reads without colour. It also shows report count, age and assignee, and has Open, Assign and Dismiss. */
const ReportQueueRow = React.forwardRef<HTMLDivElement, ReportQueueRowProps>(({ title, kind, severity, reports, age, assignee, onOpen, onAssign, onDismiss, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-wrap items-center gap-3 rounded-md border bg-card px-3 py-2", severity === "critical" ? "border-2 border-foreground" : "border-border", className)} {...props}>
    <span className="flex w-20 shrink-0 flex-col gap-1"><span aria-hidden className="flex items-end gap-0.5">{[1, 2, 3, 4].map((n) => <span key={n} className={cn("w-3 rounded-[2px] border border-foreground", n <= LEVEL[severity] ? "bg-foreground" : "bg-transparent")} style={{ height: 6 + n * 3 }} />)}</span><span className="text-xs font-semibold capitalize text-foreground">{severity}</span></span>
    <div className="min-w-0 flex-1">
      <button type="button" onClick={onOpen} className={cn("block max-w-full truncate rounded-md text-left text-sm font-medium text-foreground underline-offset-4 hover:underline", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{title}</button>
      <p className="text-xs text-muted-foreground">{kind}, {reports} {reports === 1 ? "report" : "reports"}, {age} old, {assignee ? `assigned to ${assignee}` : "unassigned"}</p>
    </div>
    <div className="flex gap-1">
      {onAssign && <button type="button" onClick={onAssign} className={cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{assignee ? "Reassign" : "Assign to me"}</button>}
      {onDismiss && <button type="button" onClick={onDismiss} className={cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Dismiss</button>}
    </div>
  </div>
));
ReportQueueRow.displayName = "ReportQueueRow";

export { ReportQueueRow };
