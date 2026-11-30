"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ProjectHealth = "on-track" | "at-risk" | "off-track";

export interface ProjectHealthChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  health?: ProjectHealth;
  /** Optional reason, e.g. "2 blockers". */
  reason?: string;
}

const MAP: Record<ProjectHealth, { label: string; cls: string; dot: string }> = {
  "on-track": { label: "On track", cls: "border-success/40 bg-success/10 text-success", dot: "bg-success" },
  "at-risk": { label: "At risk", cls: "border-warning/40 bg-warning/10 text-warning", dot: "bg-warning" },
  "off-track": { label: "Off track", cls: "border-destructive/40 bg-destructive/10 text-destructive", dot: "bg-destructive" },
};

/** Project health status chip with an optional reason. */
export const ProjectHealthChip = React.forwardRef<HTMLSpanElement, ProjectHealthChipProps>(function ProjectHealthChip(
  { className, health = "on-track", reason, ...props }, ref
) {
  const m = MAP[health];
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", m.cls, className)} {...props}>
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", m.dot)} />
      <span className="truncate">
        {m.label}
        {reason ? <span className="font-normal opacity-80"> · {reason}</span> : null}
      </span>
    </span>
  );
});
