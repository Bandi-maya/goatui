"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassStepperProps extends Omit<GlassPanelProps, "children" | "onChange"> {
  steps: readonly string[];
  /** Controlled current step index. */
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
}

/** Progress stepper on a glass lens with working Back and Next buttons. */
const GlassStepper = React.forwardRef<HTMLDivElement, GlassStepperProps>(({ steps, step, defaultStep = 0, onStepChange, height = 170, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultStep);
  const cur = step ?? inner;
  const go = (n: number) => {
    const next = Math.max(0, Math.min(steps.length - 1, n));
    if (step === undefined) setInner(next);
    onStepChange?.(next);
  };
  const btn = "min-h-11 rounded-full px-5 text-sm font-semibold transition-[transform,opacity] active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <GlassPanel ref={ref} height={height} className={cn("max-w-lg", className)} {...props}>
      <div className="w-full">
        <ol aria-label="Progress" className="flex items-start justify-between gap-1">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === cur ? "step" : undefined} className="flex min-w-0 flex-1 flex-col items-center gap-1 text-xs">
              <span className={cn("flex size-7 items-center justify-center rounded-full border text-xs font-semibold tabular-nums", i < cur ? "border-white bg-white text-black" : i === cur ? "border-white" : "border-white/40 text-white/70")}>
                {i < cur ? (
                  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className={cn("truncate", i === cur ? "font-semibold" : "text-white/70")}>{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex justify-center gap-2">
          <button type="button" className={cn(btn, "hover:bg-white/10")} disabled={cur === 0} onClick={() => go(cur - 1)}>Back</button>
          <button type="button" className={cn(btn, "bg-white text-black")} disabled={cur === steps.length - 1} onClick={() => go(cur + 1)}>Next</button>
        </div>
      </div>
    </GlassPanel>
  );
});
GlassStepper.displayName = "GlassStepper";

export { GlassStepper };
