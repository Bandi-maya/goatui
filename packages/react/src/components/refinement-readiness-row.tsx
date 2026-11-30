"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface ReadinessChecks {
  story?: boolean;
  estimate?: boolean;
  acceptance?: boolean;
  design?: boolean;
}

export interface RefinementReadinessRowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  checks?: ReadinessChecks;
}

const CHECKS: { key: keyof ReadinessChecks; label: string }[] = [
  { key: "story", label: "Story" },
  { key: "estimate", label: "Estimate" },
  { key: "acceptance", label: "Acceptance criteria" },
  { key: "design", label: "Design" },
];

/** Refinement readiness row: definition-of-ready checklist dots per backlog item. */
export const RefinementReadinessRow = React.forwardRef<HTMLDivElement, RefinementReadinessRowProps>(function RefinementReadinessRow(
  { className, title = "Saved payment methods", checks = { story: true, estimate: true, acceptance: true, design: false }, ...props }, ref
) {
  const readyCount = CHECKS.filter((c) => checks[c.key]).length;
  const ready = readyCount === CHECKS.length;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border px-3 py-2", ready ? "border-success/40 bg-success/5" : "border-border bg-card", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
          {CHECKS.map((c) => {
            const ok = !!checks[c.key];
            return (
              <span key={c.key} className={cn("flex items-center gap-1 text-[11px]", ok ? "text-success" : "text-muted-foreground")}>
                <span className={cn("flex size-3.5 items-center justify-center rounded-full border", ok ? "border-success bg-success text-success-foreground" : "border-muted-foreground/40")}>
                  {ok && <TickIcon size={8} />}
                </span>
                {c.label}
              </span>
            );
          })}
        </div>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums", ready ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
        {ready ? "Ready" : `${readyCount}/${CHECKS.length}`}
      </span>
    </div>
  );
});
