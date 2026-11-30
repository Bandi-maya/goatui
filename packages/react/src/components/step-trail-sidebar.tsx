"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface TrailStep {
  id: string;
  label: string;
  description?: string;
}

export interface StepTrailSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  steps: readonly TrailStep[];
  /** Controlled current step index, 0-based. */
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
  /** Label of the last step's forward button. */
  finishLabel?: string;
  /** Called when the forward button is pressed on the last step. */
  onFinish?: () => void;
}

/** Vertical stepper navigation with a trail, back and continue buttons. Completed steps can be revisited. */
const StepTrailSidebar = React.forwardRef<HTMLElement, StepTrailSidebarProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, finishLabel = "Finish", onFinish, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultCurrent);
    const [reached, setReached] = React.useState(defaultCurrent);
    const at = Math.min(Math.max(current ?? inner, 0), steps.length - 1);
    const last = at === steps.length - 1;

    const go = (i: number) => {
      const n = Math.min(Math.max(i, 0), steps.length - 1);
      if (current === undefined) setInner(n);
      setReached((r) => Math.max(r, n));
      if (n !== at) onCurrentChange?.(n);
    };

    return (
      <nav ref={ref} aria-label="Progress" className={cn("w-64 max-w-full rounded-md border border-border bg-card p-3", className)} {...props}>
        <ol className="flex flex-col">
          {steps.map((s, i) => {
            const done = i < at;
            const on = i === at;
            const canVisit = i <= reached;
            return (
              <li key={s.id} className="relative flex gap-3 pb-4 last:pb-0">
                {i < steps.length - 1 && <span aria-hidden className={cn("absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px", done ? "bg-primary" : "bg-border")} />}
                <button
                  type="button"
                  disabled={!canVisit}
                  aria-current={on ? "step" : undefined}
                  onClick={() => go(i)}
                  className="group flex min-w-0 flex-1 items-start gap-3 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors",
                      done && "border-primary bg-primary text-primary-foreground",
                      on && "border-primary bg-card text-primary",
                      !done && !on && "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {done ? <CheckIcon className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className={cn("block truncate text-sm font-medium", on ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
                    {s.description && <span className="block truncate text-xs text-muted-foreground">{s.description}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
          <button type="button" disabled={at === 0} onClick={() => go(at - 1)} className="h-9 flex-1 rounded-md border border-border bg-card text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">
            Back
          </button>
          <button type="button" onClick={() => (last ? onFinish?.() : go(at + 1))} className="h-9 flex-1 rounded-md bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">
            {last ? finishLabel : "Continue"}
          </button>
        </div>
      </nav>
    );
  }
);
StepTrailSidebar.displayName = "StepTrailSidebar";

export { StepTrailSidebar };
