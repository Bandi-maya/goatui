"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, money, useControllable } from "../lib/ins-utils";

export interface DeductibleOption {
  deductible: number;
  premium: number;
}

export interface DeductibleSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  /** Options from lowest to highest deductible. */
  options: readonly DeductibleOption[];
  /** Index of the chosen option. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number, option: DeductibleOption) => void;
  currency?: string;
  period?: string;
}

/** Trade a higher deductible for a lower premium. A native range input steps through the options. */
const DeductibleSlider = React.forwardRef<HTMLDivElement, DeductibleSliderProps>(({ options, value, defaultValue = 0, onValueChange, currency = "$", period = "mo", className, ...props }, ref) => {
  const [i, setI] = useControllable(value, defaultValue, (n) => onValueChange?.(n, options[n]));
  const o = options[Math.min(i, options.length - 1)];
  const id = React.useId();
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <label htmlFor={id} className="text-sm font-bold">Deductible</label>
      <input id={id} type="range" min={0} max={options.length - 1} step={1} value={i} aria-valuetext={`${money(o.deductible, currency)} deductible, ${money(o.premium, currency)} per ${period}`} onChange={(e) => setI(Number(e.target.value))} className={cn("mt-2 h-11 w-full cursor-pointer accent-primary", focusRing)} />
      <div className="flex justify-between text-sm">
        <span>{money(o.deductible, currency)} <span className="text-xs text-muted-foreground">deductible</span></span>
        <output htmlFor={id} className="font-bold tabular-nums">{money(o.premium, currency)} / {period}</output>
      </div>
    </div>
  );
});
DeductibleSlider.displayName = "DeductibleSlider";

export { DeductibleSlider };
