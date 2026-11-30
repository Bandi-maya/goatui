"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type QueueStatus = "waiting" | "active" | "done" | "failed";

export interface QueueJob {
  id: string;
  label: string;
  status: QueueStatus;
  detail?: string;
}

export interface QueueListProps extends React.HTMLAttributes<HTMLDivElement> {
  jobs: readonly QueueJob[];
  onRetry?: (id: string) => void;
  onCancel?: (id: string) => void;
}

const WORD: Record<QueueStatus, string> = { waiting: "Waiting", active: "Running", done: "Done", failed: "Failed" };

/** Job queue with a count summary. Active rows pulse a bar, failed rows offer retry, waiting rows offer cancel. */
const QueueList = React.forwardRef<HTMLDivElement, QueueListProps>(({ jobs, onRetry, onCancel, className, ...props }, ref) => {
  const count = (s: QueueStatus) => jobs.filter((j) => j.status === s).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <p className="border-b border-border px-3 py-2 text-xs tabular-nums text-muted-foreground" aria-live="polite">{count("active")} running · {count("waiting")} waiting · {count("done")} done · {count("failed")} failed</p>
      <ul className="divide-y divide-border">
        {jobs.map((j) => (
          <li key={j.id} className="flex min-h-12 items-center gap-3 px-3 py-2">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">{j.label}</span>
              {j.detail && <span className="block truncate text-xs text-muted-foreground">{j.detail}</span>}
              {j.status === "active" && <span aria-hidden className="mt-1 block h-1 overflow-hidden rounded-full bg-border"><span className="block h-full w-1/3 animate-pulse rounded-full bg-primary motion-reduce:animate-none" /></span>}
            </span>
            <span className={cn("shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-medium", j.status === "failed" ? "bg-destructive text-destructive-foreground" : j.status === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{WORD[j.status]}</span>
            {j.status === "failed" && onRetry && <button type="button" onClick={() => onRetry(j.id)} className="h-9 rounded-md border border-border px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button>}
            {j.status === "waiting" && onCancel && <button type="button" onClick={() => onCancel(j.id)} className="h-9 rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Cancel</button>}
          </li>
        ))}
      </ul>
    </div>
  );
});
QueueList.displayName = "QueueList";

export { QueueList };
