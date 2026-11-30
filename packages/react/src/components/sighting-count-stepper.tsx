"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SightingCountStepperProps extends Base {
  species: string;
  count: number;
  onCountChange: (count: number) => void;
}

/** Tally stepper for how many of a species you saw. Never goes below zero. */
export const SightingCountStepper = React.forwardRef<HTMLDivElement, SightingCountStepperProps>(({ species, count, onCountChange, className, label, ...props }, ref) => {
  const b = "grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-lg font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label={label ?? `${species} count`} className={cn("box-border flex w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{species}</span>
      <button type="button" disabled={count <= 0} onClick={() => onCountChange(count - 1)} aria-label={`Fewer ${species}`} className={b}>{"\u2212"}</button>
      <span className="w-8 text-center text-lg font-bold tabular-nums text-foreground" aria-live="polite">{count}</span>
      <button type="button" onClick={() => onCountChange(count + 1)} aria-label={`More ${species}`} className={b}>+</button>
    </div>
  );
});
SightingCountStepper.displayName = "SightingCountStepper";
