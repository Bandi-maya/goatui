"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ScheduledReportCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  /** Cadence text, for example "Every Monday, 9:00 AM". */
  cadence: string;
  recipients: string[];
  format: string;
  enabled: boolean;
  onEnabledChange: (next: boolean) => void;
  onEdit?: () => void;
  /** Recipients shown before +N. */
  maxRecipients?: number;
}

/** Scheduled report email with recipients and an on or off switch. */
export const ScheduledReportCard = React.forwardRef<HTMLDivElement, ScheduledReportCardProps>(({ title, cadence, recipients, format, enabled, onEnabledChange, onEdit, maxRecipients = 2, className, label, ...props }, ref) => {
  const shown = recipients.slice(0, maxRecipients);
  const more = recipients.length - shown.length;
  return (
    <article ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", !enabled && "opacity-75", className)} {...props}>
      <div className="flex items-start justify-between gap-3"><div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3><p className="m-0 text-xs text-muted-foreground">{cadence}, {format}</p></div>
        <button type="button" role="switch" aria-checked={enabled} aria-label={`${title} enabled`} onClick={() => onEnabledChange(!enabled)} className={cn("relative h-5 w-9 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", enabled ? "bg-primary" : "bg-muted-foreground/40")}><span aria-hidden="true" className={cn("absolute left-0.5 top-0.5 size-4 rounded-full bg-primary-foreground shadow-sm transition-transform motion-reduce:transition-none", enabled ? "translate-x-4" : "translate-x-0")} /></button></div>
      <p className="m-0 text-xs text-foreground">To {shown.join(", ")}{more > 0 ? ` +${more}` : ""}</p>
      {onEdit && <button type="button" onClick={onEdit} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring justify-self-start">Edit schedule</button>}
    </article>
  );
});
ScheduledReportCard.displayName = "ScheduledReportCard";
