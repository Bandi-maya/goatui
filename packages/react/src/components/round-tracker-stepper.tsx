"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RoundTrackerStepperProps extends Base {
  round: number;
  /** Total rounds, optional. */
  total?: number;
  onRoundChange: (round: number) => void;
}

/** Round stepper. Written as "Round 3 of 8". Never goes below 1 or above the total. */
export const RoundTrackerStepper = React.forwardRef<HTMLDivElement, RoundTrackerStepperProps>(({ round, total, onRoundChange, className, label, ...props }, ref) => {
  const b = "grid h-9 w-9 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-base font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label={label ?? "Round"} className={cn("box-border flex w-full max-w-xs items-center gap-3 rounded-xl border border-border bg-card px-3 py-2", className)} {...props}>
      <button type="button" disabled={round <= 1} onClick={() => onRoundChange(round - 1)} aria-label="Previous round" className={b}>{"\u2212"}</button>
      <p className="m-0 min-w-0 flex-1 text-center text-base font-bold tabular-nums text-foreground" aria-live="polite">Round {round}{total !== undefined && <span className="text-sm font-medium text-muted-foreground"> of {total}</span>}</p>
      <button type="button" disabled={total !== undefined && round >= total} onClick={() => onRoundChange(round + 1)} aria-label="Next round" className={b}>+</button>
    </div>
  );
});
RoundTrackerStepper.displayName = "RoundTrackerStepper";
