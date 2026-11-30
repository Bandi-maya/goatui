"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type QueueStatus = "queued" | "active" | "paused" | "done";
export interface ProjectQueueRowProps extends Base {
  name: string;
  /** Place in the queue from 1. */
  position: number;
  status: QueueStatus;
  /** Short detail, for example "Cardigan, DK wool". */
  detail?: string;
  onStart?: () => void;
}

const Q: Record<QueueStatus, { word: string; cls: string }> = { queued: { word: "Queued", cls: "bg-muted" }, active: { word: "On the needles", cls: "bg-primary/15" }, paused: { word: "Paused", cls: "bg-warning/20" }, done: { word: "Done", cls: "bg-success/15" } };

/** Project queue row with a written status and a Start button for queued items. */
export const ProjectQueueRow = React.forwardRef<HTMLDivElement, ProjectQueueRowProps>(({ name, position, status, detail, onStart, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold tabular-nums text-foreground">{position}</span>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
      {detail && <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>}
    </div>
    <span className={cn("inline-flex min-h-6 shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold text-foreground", Q[status].cls)}>{Q[status].word}</span>
    {onStart && status === "queued" && <button type="button" onClick={onStart} aria-label={`Start ${name}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Start</button>}
  </div>
));
ProjectQueueRow.displayName = "ProjectQueueRow";
