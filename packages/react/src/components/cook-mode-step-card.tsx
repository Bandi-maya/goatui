"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookModeStepCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Steps in order. */
  steps: readonly string[];
  /** Current step, from 0. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Called on the last step's Finish button. */
  onFinish?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const Chev = ({ dir }: { dir: "l" | "r" }) => <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={dir === "l" ? "M12.5 4.5L7 10l5.5 5.5" : "M7.5 4.5L13 10l-5.5 5.5"} /></svg>;

/** A hands-busy cook mode step. The step number and total, the instruction in large text that reads from an arm's length, a progress line, and big Back and Next buttons with chevrons. The last step shows Finish. Arrow keys also move between steps. */
const CookModeStepCard = React.forwardRef<HTMLDivElement, CookModeStepCardProps>(({ steps, index, defaultIndex = 0, onIndexChange, onFinish, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultIndex), i = Math.max(0, Math.min(steps.length - 1, index ?? inner)), last = i === steps.length - 1;
  const go = (n: number) => { const c = Math.max(0, Math.min(steps.length - 1, n)); setInner(c); onIndexChange?.(c); };
  return (
    <div ref={ref} tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }} className={cn("w-full max-w-md rounded-md border-2 border-foreground bg-card p-4", focus, className)} {...props}>
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground" aria-live="polite">Step {i + 1} of {steps.length}</p>
      <p className="mt-2 min-h-24 text-2xl font-semibold leading-snug text-foreground">{steps[i]}</p>
      <div role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1} className="mt-3 flex gap-1">{steps.map((_, k) => <span key={k} className={cn("h-1.5 flex-1 rounded-sm border border-foreground", k <= i ? "bg-foreground" : "bg-transparent")} />)}</div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" disabled={i === 0} onClick={() => go(i - 1)} className={cn("flex min-h-14 items-center justify-center gap-1 rounded-md border-2 border-foreground text-base font-semibold text-foreground disabled:border-border disabled:text-muted-foreground", focus)}><Chev dir="l" />Back</button>
        {last ? <button type="button" onClick={onFinish} className={cn("min-h-14 rounded-md border-2 border-foreground bg-foreground text-base font-semibold text-background", focus)}>Finish</button> : <button type="button" onClick={() => go(i + 1)} className={cn("flex min-h-14 items-center justify-center gap-1 rounded-md border-2 border-foreground bg-foreground text-base font-semibold text-background", focus)}>Next<Chev dir="r" /></button>}
      </div>
    </div>
  );
});
CookModeStepCard.displayName = "CookModeStepCard";

export { CookModeStepCard };
