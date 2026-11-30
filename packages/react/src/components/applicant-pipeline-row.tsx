"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, focusRing, pillButton, useControllable } from "../lib/jobs-utils";

export interface ApplicantPipelineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  role: string;
  appliedLabel?: string;
  /** Stage names in order, for example Applied, Screen, Interview, Offer. */
  stages: readonly string[];
  stage?: number;
  defaultStage?: number;
  onStageChange?: (stage: number) => void;
  rejected?: boolean;
  onReject?: () => void;
}

/** One applicant in a hiring pipeline. Advance moves to the next stage. */
const ApplicantPipelineRow = React.forwardRef<HTMLDivElement, ApplicantPipelineRowProps>(({ name, role, appliedLabel, stages, stage, defaultStage = 0, onStageChange, rejected = false, onReject, className, ...props }, ref) => {
  const [s, setS] = useControllable(stage, defaultStage, onStageChange);
  const last = s >= stages.length - 1;
  return (
    <div ref={ref} className={cn("flex w-full max-w-[560px] flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground", rejected && "opacity-60", className)} {...props}>
      <Initials name={name} />
      <div className="min-w-[140px] flex-1">
        <strong className="block text-sm">{name}</strong>
        <span className="text-xs text-muted-foreground">{role}{appliedLabel ? ` · ${appliedLabel}` : ""}</span>
      </div>
      <ol aria-label={`Stages for ${name}`} className="flex items-center gap-1.5">
        {stages.map((st, i) => (
          <li key={st} aria-current={i === s && !rejected ? "step" : undefined} className="flex items-center gap-1.5">
            <i aria-hidden="true" className={cn("size-2.5 rounded-full", i <= s ? "bg-primary" : "bg-border")} />
            <span className={cn("text-xs", i === s ? "font-semibold" : "sr-only")}>{st}{i === s ? "" : i < s ? " (done)" : ""}</span>
          </li>
        ))}
      </ol>
      {rejected ? (
        <span role="status" className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-semibold text-destructive">Rejected</span>
      ) : (
        <div className="flex gap-2">
          <button type="button" disabled={last} onClick={() => setS(Math.min(stages.length - 1, s + 1))} className={cn(pillButton, "bg-foreground text-background disabled:opacity-40")} aria-label={`Advance ${name}`}>Advance</button>
          <button type="button" onClick={onReject} className={cn(pillButton, "border border-border")} aria-label={`Reject ${name}`}>Reject</button>
        </div>
      )}
    </div>
  );
});
ApplicantPipelineRow.displayName = "ApplicantPipelineRow";

export { ApplicantPipelineRow };
