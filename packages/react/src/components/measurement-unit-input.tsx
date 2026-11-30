"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface MeasurementUnitInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  unit?: "cm" | "in";
  defaultUnit?: "cm" | "in";
  onUnitChange?: (unit: "cm" | "in") => void;
}

/** Measurement input with unit toggle: value plus cm/in conversion. */
export const MeasurementUnitInput = React.forwardRef<HTMLDivElement, MeasurementUnitInputProps>(function MeasurementUnitInput(
  { className, label = "Fabric length", value, defaultValue = 45, onChange, unit, defaultUnit = "cm", onUnitChange, ...props }, ref
) {
  const [valRaw, setVal] = useControllable<number | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const [unitRaw, setUnit] = useControllable<"cm" | "in" | undefined>(unit, defaultUnit, (v) => v !== undefined && onUnitChange?.(v));
  const current = valRaw ?? defaultValue;
  const u = unitRaw ?? defaultUnit;
  const other = u === "cm" ? (current / 2.54).toFixed(1) : (current * 2.54).toFixed(1);
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-lg border border-border bg-card px-3 py-2", className)} {...props}>
      <label className="min-w-0 flex-1 break-words text-sm text-foreground" htmlFor="measure-input">{label}</label>
      <input
        id="measure-input"
        type="number"
        inputMode="decimal"
        value={current}
        onChange={(e) => setVal(Number(e.target.value))}
        className={cn("w-20 shrink-0 rounded-md border border-input bg-background px-2 py-1 text-right text-sm tabular-nums text-foreground", FOCUS_RING)}
      />
      <div className="flex shrink-0 rounded-md border border-border" role="radiogroup" aria-label="Unit">
        {(["cm", "in"] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={u === opt}
            onClick={() => setUnit(opt)}
            className={cn("px-2 py-1 text-xs font-medium transition-colors", u === opt ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted", FOCUS_RING)}
          >
            {opt}
          </button>
        ))}
      </div>
      <span className="w-16 shrink-0 text-right text-xs tabular-nums text-muted-foreground">= {other} {u === "cm" ? "in" : "cm"}</span>
    </div>
  );
});
