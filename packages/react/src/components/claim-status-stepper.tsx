"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/ins-utils";

export interface ClaimStatusStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  steps: readonly string[];
  /** Index of the current step. Steps before it are done. */
  current: number;
  claimId?: string;
}

/** Claim progress as an ordered list. Done, current and upcoming are written out. */
const ClaimStatusStepper = React.forwardRef<HTMLDivElement, ClaimStatusStepperProps>(({ steps, current, claimId, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
    {claimId ? <strong className="text-sm">Claim {claimId}</strong> : null}
    <ol className="mt-3">
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "current" : "upcoming";
        return (
          <li key={s} aria-current={state === "current" ? "step" : undefined} className="relative flex gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 ? <span aria-hidden="true" className={cn("absolute left-[9px] top-5 h-full w-px", i < current ? "bg-primary" : "bg-border")} /> : null}
            <span aria-hidden="true" className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 text-[10px] font-bold", state === "done" ? "border-primary bg-primary text-primary-foreground" : state === "current" ? "border-primary bg-background" : "border-border bg-background")}>{state === "done" ? "✓" : ""}</span>
            <div><span className={cn("block text-sm font-medium", state === "upcoming" && "text-muted-foreground")}>{s}</span><span className="text-xs text-muted-foreground capitalize">{state}</span></div>
          </li>
        );
      })}
    </ol>
  </div>
));
ClaimStatusStepper.displayName = "ClaimStatusStepper";

export { ClaimStatusStepper };
