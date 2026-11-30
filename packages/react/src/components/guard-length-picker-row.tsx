"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface GuardOption {
  guard: number;
  mm: number;
}

export interface GuardLengthPickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  options?: GuardOption[];
  defaultGuard?: number;
  onGuardChange?: (guard: number) => void;
}

const DEMO: GuardOption[] = [1, 2, 3, 4, 5, 6, 7, 8].map((g) => ({ guard: g, mm: g * 3 }));

/** Guard length picker row: choose a clipper guard number, each showing its cut length. */
export const GuardLengthPickerRow = React.forwardRef<HTMLDivElement, GuardLengthPickerRowProps>(function GuardLengthPickerRow(
  { className, options = DEMO, defaultGuard = 3, onGuardChange, ...props }, ref
) {
  const [guard, setGuard] = React.useState(defaultGuard);
  return (
    <div ref={ref} role="radiogroup" aria-label="Clipper guard" className={cn("flex w-full flex-wrap gap-1", className)} {...props}>
      {options.map((o) => {
        const on = o.guard === guard;
        return (
          <button
            key={o.guard}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`Guard ${o.guard}, ${o.mm} mm`}
            onClick={() => { setGuard(o.guard); onGuardChange?.(o.guard); }}
            className={cn("w-9 rounded-md border py-1 text-center transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING)}
          >
            <span className="block text-sm font-semibold tabular-nums text-foreground">#{o.guard}</span>
            <span className="block text-[10px] tabular-nums text-muted-foreground">{o.mm}mm</span>
          </button>
        );
      })}
    </div>
  );
});
