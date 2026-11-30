"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon, XSmallIcon } from "../lib/select-shared";

export interface SubmissionHistoryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: "accepted" | "wrong-answer" | "time-limit";
  language?: string;
  runtime?: string;
  memory?: string;
  submittedAt?: string;
}

const STATUS_META = {
  accepted: { label: "Accepted", tone: "text-success", bg: "bg-success/10" },
  "wrong-answer": { label: "Wrong answer", tone: "text-destructive", bg: "bg-destructive/10" },
  "time-limit": { label: "Time limit exceeded", tone: "text-warning", bg: "bg-warning/10" },
} as const;

/** Submission history row: verdict, runtime, memory and language. */
export const SubmissionHistoryRow = React.forwardRef<HTMLDivElement, SubmissionHistoryRowProps>(function SubmissionHistoryRow(
  { className, status = "accepted", language = "TypeScript", runtime = "42ms", memory = "38.2 MB", submittedAt = "2h ago", ...props }, ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full", meta.bg, meta.tone)} aria-hidden="true">
        {status === "accepted" ? <TickIcon size={11} /> : status === "wrong-answer" ? <XSmallIcon size={10} /> : (
          <svg viewBox="0 0 24 24" className="size-3 fill-current"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5h-2v6l5.2 3.1 1-1.7-4.2-2.4V7z" /></svg>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", meta.tone)}>{meta.label}</p>
        <p className="break-words text-xs text-muted-foreground">{language} · {submittedAt}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm tabular-nums text-foreground">{runtime}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{memory}</p>
      </div>
    </div>
  );
});
