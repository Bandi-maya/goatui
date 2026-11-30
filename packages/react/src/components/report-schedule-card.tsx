"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReportScheduleCardProps extends Omit<LoaderBaseProps, "children" | "title" | "onToggle"> {
  name: string;
  /** Plain-language cadence, such as "Every Monday, 8:00 AM". */
  cadence: string;
  recipients: string[];
  format?: string;
  /** Next run text. */
  nextRun?: string;
  enabled: boolean;
  onEnabledChange: (next: boolean) => void;
  onEdit?: () => void;
}

/** Scheduled report with cadence, recipients and an on/off switch. */
export const ReportScheduleCard = React.forwardRef<HTMLDivElement, ReportScheduleCardProps>(({ name, cadence, recipients, format = "PDF", nextRun, enabled, onEnabledChange, onEdit, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? name} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", !enabled && "opacity-80", className)} {...props}>
    <div className="flex items-start justify-between gap-3">
      <div className="grid min-w-0 gap-0.5">
        <h3 className="m-0 truncate text-sm font-semibold text-foreground">{name}</h3>
        <p className="m-0 text-xs text-muted-foreground">{cadence}, {format}</p>
      </div>
      <button type="button" role="switch" aria-checked={enabled} aria-label={`${name} schedule`} onClick={() => onEnabledChange(!enabled)} className={cn("relative h-5 w-9 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", enabled ? "bg-primary" : "bg-muted")}>
        <span aria-hidden="true" className={cn("absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-background shadow transition-transform duration-200 motion-reduce:transition-none", enabled && "translate-x-4")} />
      </button>
    </div>
    <p className="m-0 truncate text-xs text-foreground">To {recipients.length > 2 ? `${recipients.slice(0, 2).join(", ")} and ${recipients.length - 2} more` : recipients.join(", ")}</p>
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <span>{enabled ? (nextRun ? `Next: ${nextRun}` : "Scheduled") : "Paused"}</span>
      {onEdit && <button type="button" onClick={onEdit} className="appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
    </div>
  </article>
));
ReportScheduleCard.displayName = "ReportScheduleCard";
