"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface DeliveryRadiusSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: "km" | "mi";
  /** Accessible name. Default "Delivery radius". */
  label?: string;
  /** Extra line under the value, such as "About 4,200 homes" or a fee. */
  helper?: (value: number) => React.ReactNode;
}

/** Radius picker with a native range input and a drawn set of rings that grows with the value (no map). Arrow keys step, 44px thumb target. */
export function DeliveryRadiusSlider({ value, defaultValue, onValueChange, min = 1, max = 20, step = 1, unit = "km", label = "Delivery radius", helper, className, ...props }: DeliveryRadiusSliderProps) {
  const [v, setV] = useControllable<number>(value, defaultValue ?? min, onValueChange);
  const id = React.useId();
  const pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
  const ring = 28 + (pct / 100) * 72;
  return (
    <div className={cn("space-y-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        <output htmlFor={id} className="text-sm font-semibold tabular-nums">{v} {unit}</output>
      </div>
      <div aria-hidden className="relative mx-auto flex h-28 items-center justify-center overflow-hidden rounded-lg bg-muted">
        <span className="absolute rounded-full border border-border" style={{ width: `${ring * 0.5}%`, aspectRatio: "1" }} />
        <span className="absolute rounded-full border border-primary bg-primary/10 transition-[width] duration-200 motion-reduce:transition-none" style={{ height: `${ring}%`, aspectRatio: "1" }} />
        <span className="relative size-2 rounded-full bg-primary" />
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => setV(Number(e.target.value))} aria-valuetext={`${v} ${unit === "km" ? "kilometers" : "miles"}`} className="h-11 w-full cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-ring" />
      <div className="flex justify-between text-xs text-muted-foreground"><span>{min} {unit}</span><span>{max} {unit}</span></div>
      {helper && <p className="text-sm text-muted-foreground">{helper(v)}</p>}
    </div>
  );
}
