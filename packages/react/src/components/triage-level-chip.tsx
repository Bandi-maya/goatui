"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TriageLevel = 1 | 2 | 3 | 4 | 5;

export interface TriageLevelChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  level?: TriageLevel;
  label?: string;
  typicalWait?: string;
}

const LEVEL_META: Record<TriageLevel, { label: string; tone: string }> = {
  1: { label: "Resuscitation", tone: "bg-destructive/15 text-destructive" },
  2: { label: "Emergency", tone: "bg-destructive/10 text-destructive" },
  3: { label: "Urgent", tone: "bg-warning/10 text-warning" },
  4: { label: "Semi-urgent", tone: "bg-primary/10 text-primary" },
  5: { label: "Non-urgent", tone: "bg-success/10 text-success" },
};

/** Emergency triage level chip: severity level with typical wait. */
export const TriageLevelChip = React.forwardRef<HTMLDivElement, TriageLevelChipProps>(function TriageLevelChip(
  { className, level = 3, label, typicalWait = "seen within 30 min", ...props }, ref
) {
  const meta = LEVEL_META[level];
  return (
    <div ref={ref} className={cn("inline-flex max-w-full items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3", className)} {...props}>
      <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums", meta.tone)} aria-hidden="true">
        {level}
      </span>
      <span className="min-w-0 break-words text-xs">
        <span className="font-semibold text-foreground">{label ?? meta.label}</span>
        <span className="text-muted-foreground"> · {typicalWait}</span>
      </span>
    </div>
  );
});
