"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlanStepStatus = "done" | "current" | "scheduled";

export interface TreatmentPlanStepRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  step?: number;
  title?: string;
  phase?: string;
  detail?: string;
  estimate?: string;
  status?: PlanStepStatus;
}

const STATUS_META: Record<PlanStepStatus, { label: string; tone: string; dot: string }> = {
  done: { label: "Done", tone: "bg-success/10 text-success", dot: "bg-success" },
  current: { label: "In progress", tone: "bg-primary/10 text-primary", dot: "bg-primary" },
  scheduled: { label: "Scheduled", tone: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
};

/** Treatment plan step row: one phase of a multi-visit plan with status and estimate. */
export const TreatmentPlanStepRow = React.forwardRef<HTMLDivElement, TreatmentPlanStepRowProps>(function TreatmentPlanStepRow(
  {
    className,
    step = 2,
    title = "Dental scaling under sedation",
    phase = "Phase 2 of 3",
    detail = "Full mouth scaling and polish; pre-anaesthetic bloods reviewed.",
    estimate = "₹6,500",
    status = "current",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="relative mt-1 flex shrink-0 flex-col items-center" aria-hidden="true">
        <span className={cn("size-2.5 rounded-full", meta.dot)} />
        <span className="mt-1 w-px flex-1 bg-border" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          Step {step}: {title}
        </p>
        <p className="break-words text-xs text-muted-foreground">{phase} · {detail}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
        <span className="text-xs font-semibold tabular-nums text-foreground">{estimate}</span>
      </div>
    </div>
  );
});
