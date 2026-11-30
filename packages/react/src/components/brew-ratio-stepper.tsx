"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BrewRatioStepperProps extends Base {
  /** Coffee dose in grams. */
  dose: number;
  /** Water per gram of coffee, for example 16 for 1:16. */
  ratio: number;
  onDoseChange: (dose: number) => void;
}

/** Dose stepper that shows the water amount for a fixed ratio. Dose is controlled by the app. */
export const BrewRatioStepper = React.forwardRef<HTMLDivElement, BrewRatioStepperProps>(({ dose, ratio, onDoseChange, className, label, ...props }, ref) => {
  const b = "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card text-base font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label={label ?? "Brew ratio"} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <button type="button" disabled={dose <= 1} onClick={() => onDoseChange(dose - 1)} aria-label="Less coffee" className={b}>{"\u2212"}</button>
      <div className="min-w-0 flex-1 text-center"><p className="m-0 text-lg font-bold tabular-nums text-foreground">{dose} g coffee</p><p className="m-0 text-xs tabular-nums text-muted-foreground">{Math.round(dose * ratio)} g water {"\u00b7"} 1:{ratio}</p></div>
      <button type="button" onClick={() => onDoseChange(dose + 1)} aria-label="More coffee" className={b}>+</button>
    </div>
  );
});
BrewRatioStepper.displayName = "BrewRatioStepper";
