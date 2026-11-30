"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BodyScanStepsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Body regions in the order of the scan. */
  regions?: readonly string[];
  /** Index of the current region. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

const REGIONS = ["Feet", "Calves", "Thighs", "Hips", "Belly", "Chest", "Hands", "Arms", "Shoulders", "Neck", "Face", "Whole body"];
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A guided body scan from the feet up. Regions before the current one are ticked, the current one has a heavy bar and the word Now, and chevron buttons move back and forward. */
const BodyScanSteps = React.forwardRef<HTMLDivElement, BodyScanStepsProps>(({ regions = REGIONS, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultIndex), cur = Math.min(regions.length - 1, Math.max(0, index ?? inner));
  const go = (n: number) => { const x = Math.min(regions.length - 1, Math.max(0, n)); setInner(x); onIndexChange?.(x); };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Previous region" disabled={cur === 0} onClick={() => go(cur - 1)} className={cn("flex h-10 w-10 items-center justify-center rounded-md border-2 border-border text-foreground disabled:opacity-40", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4.5L7 10l5.5 5.5" /></svg></button>
        <div aria-live="polite" className="min-w-0 flex-1 text-center"><p className="text-xs text-muted-foreground">Step {cur + 1} of {regions.length}</p><p className="truncate text-lg font-semibold text-foreground">{regions[cur]}</p></div>
        <button type="button" aria-label="Next region" disabled={cur === regions.length - 1} onClick={() => go(cur + 1)} className={cn("flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-background disabled:border-border disabled:bg-muted disabled:text-muted-foreground", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></button>
      </div>
      <ol className="mt-3 flex flex-col">
        {regions.map((r, i) => (
          <li key={r} aria-current={i === cur ? "step" : undefined} className={cn("flex items-center gap-2 border-l-4 py-1 pl-3 text-sm", i === cur ? "border-foreground font-semibold text-foreground" : "border-border text-muted-foreground")}>
            <span aria-hidden className="flex h-4 w-4 items-center justify-center">{i < cur ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>
            {r}{i < cur && <span className="sr-only">, done</span>}{i === cur && <span className="ml-auto text-xs">Now</span>}
          </li>
        ))}
      </ol>
    </div>
  );
});
BodyScanSteps.displayName = "BodyScanSteps";

export { BodyScanSteps };
