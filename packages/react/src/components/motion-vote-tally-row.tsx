"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MotionVoteTallyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  motion?: string;
  movedBy?: string;
  inFavor?: number;
  against?: number;
  abstain?: number;
}

/** Motion and vote tally row: a motion with for, against and abstain counts and its outcome. */
export const MotionVoteTallyRow = React.forwardRef<HTMLDivElement, MotionVoteTallyRowProps>(function MotionVoteTallyRow(
  { className, motion = "Approve the FY2027 operating budget", movedBy = "moved by R. Subramanian", inFavor = 7, against = 1, abstain = 1, ...props }, ref
) {
  const total = inFavor + against + abstain;
  const carried = inFavor > against;
  const w = (n: number) => `${total ? (n / total) * 100 : 0}%`;
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{motion}</p>
          <p className="break-words text-xs text-muted-foreground">{movedBy}</p>
        </div>
        <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", carried ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>{carried ? "Carried" : "Failed"}</span>
      </div>
      <div className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={`${inFavor} for, ${against} against, ${abstain} abstain`}>
        <div className="h-full bg-success" style={{ width: w(inFavor) }} />
        <div className="h-full bg-destructive" style={{ width: w(against) }} />
        <div className="h-full bg-muted-foreground" style={{ width: w(abstain) }} />
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">For {inFavor} · Against {against} · Abstain {abstain}</p>
    </div>
  );
});
