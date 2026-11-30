"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ScheduledPostRowProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  channel: string;
  /** Display text such as "Thu, Dec 3, 9:30 AM". */
  when: string;
  status?: "scheduled" | "failed" | "paused";
  onReschedule?: () => void;
  onCancel?: () => void;
}

const ST = { scheduled: "bg-primary/15 text-primary", failed: "bg-destructive/15 text-destructive", paused: "bg-muted text-muted-foreground" } as const;

/** Queue row for a scheduled post with reschedule and cancel actions. */
export const ScheduledPostRow = React.forwardRef<HTMLDivElement, ScheduledPostRowProps>(({ title, channel, when, status = "scheduled", onReschedule, onCancel, className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? `${title}, ${channel}, ${when}`} className={cn("box-border flex w-full items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="grid min-w-0 flex-1 gap-0.5"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="truncate text-xs tabular-nums text-muted-foreground">{channel}, {when}</span></div>
    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", ST[status])}>{status}</span>
    {onReschedule && <button type="button" onClick={onReschedule} className="h-7 shrink-0 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reschedule</button>}
    {onCancel && <button type="button" onClick={onCancel} aria-label={`Cancel ${title}`} className="h-7 shrink-0 appearance-none rounded-md border-0 bg-transparent px-2 text-xs font-medium text-destructive hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Cancel</button>}
  </div>
));
ScheduledPostRow.displayName = "ScheduledPostRow";
