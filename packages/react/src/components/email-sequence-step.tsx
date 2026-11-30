"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface EmailSequenceStepProps extends Omit<LoaderBaseProps, "children" | "title"> {
  /** 1-based step number. */
  step: number;
  subject: string;
  /** Wait text before sending, such as "Wait 2 days". */
  delay?: string;
  status: "draft" | "scheduled" | "sent" | "paused";
  /** Open rate 0 to 100, shown when sent. */
  openRate?: number;
  /** Replies, shown when sent. */
  replies?: number;
  onEdit?: () => void;
}

const STATUS = { draft: "bg-muted text-muted-foreground", scheduled: "bg-primary/15 text-primary", sent: "bg-success/15 text-success", paused: "bg-warning/15 text-foreground" } as const;

/** One step in an outreach sequence: subject, wait time, status and results. */
export const EmailSequenceStep = React.forwardRef<HTMLDivElement, EmailSequenceStepProps>(({ step, subject, delay, status, openRate, replies, onEdit, className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? `Step ${step}: ${subject}`} className={cn("box-border grid w-full max-w-md gap-1.5", className)} {...props}>
    {delay && <p className="m-0 pl-3 text-[11px] text-muted-foreground">{delay}</p>}
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
      <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold tabular-nums text-foreground">{step}</span>
      <div className="grid min-w-0 flex-1 gap-0.5">
        <span className="truncate text-sm font-medium text-foreground">{subject}</span>
        {status === "sent" && (openRate !== undefined || replies !== undefined) && (
          <span className="text-xs tabular-nums text-muted-foreground">{openRate !== undefined ? `${openRate}% opened` : ""}{openRate !== undefined && replies !== undefined ? ", " : ""}{replies !== undefined ? `${replies} ${replies === 1 ? "reply" : "replies"}` : ""}</span>
        )}
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", STATUS[status])}>{status}</span>
      {onEdit && <button type="button" onClick={onEdit} className="h-7 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-2.5 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Edit</button>}
    </div>
  </div>
));
EmailSequenceStep.displayName = "EmailSequenceStep";
