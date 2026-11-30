"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/wx-utils";

export type TemperatureUnit = "C" | "F";

export interface TemperatureUnitToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  value?: TemperatureUnit;
  defaultValue?: TemperatureUnit;
  onValueChange?: (unit: TemperatureUnit) => void;
}

/** Celsius or Fahrenheit as two native radios in a segmented control. */
const TemperatureUnitToggle = React.forwardRef<HTMLDivElement, TemperatureUnitToggleProps>(({ value, defaultValue = "C", onValueChange, className, ...props }, ref) => {
  const name = React.useId();
  const [cur, setCur] = useControllable<TemperatureUnit>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Temperature unit" className={cn("inline-flex rounded-full bg-secondary p-1", className)} {...props}>
      {(["C", "F"] as const).map((u) => (
        <label key={u} className="relative">
          <input type="radio" name={name} value={u} checked={cur === u} onChange={() => setCur(u)} aria-label={u === "C" ? "Celsius" : "Fahrenheit"} className="peer sr-only" />
          <span aria-hidden="true" className="inline-flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-full px-4 text-sm font-semibold text-secondary-foreground peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">°{u}</span>
        </label>
      ))}
    </div>
  );
});
TemperatureUnitToggle.displayName = "TemperatureUnitToggle";

export { TemperatureUnitToggle };
