"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RecordingStatus = "planned" | "recording" | "recorded" | "mixed";

export interface EpisodeRecordingStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  number?: number;
  title?: string;
  status?: RecordingStatus;
  recordedMinutes?: number;
}

const META: Record<RecordingStatus, { label: string; tone: string }> = {
  planned: { label: "Planned", tone: "bg-muted text-muted-foreground" },
  recording: { label: "Recording", tone: "bg-destructive/10 text-destructive" },
  recorded: { label: "Recorded", tone: "bg-warning/10 text-warning" },
  mixed: { label: "Mixed", tone: "bg-success/10 text-success" },
};

/** Episode recording status row: where an episode is in the recording pipeline. */
export const EpisodeRecordingStatusRow = React.forwardRef<HTMLDivElement, EpisodeRecordingStatusRowProps>(function EpisodeRecordingStatusRow(
  { className, number = 42, title = "Why small teams ship faster", status = "recorded", recordedMinutes = 47, ...props }, ref
) {
  const m = META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-9 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">#{number}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        {status !== "planned" && <p className="text-xs tabular-nums text-muted-foreground">{recordedMinutes} min raw audio</p>}
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
    </div>
  );
});
