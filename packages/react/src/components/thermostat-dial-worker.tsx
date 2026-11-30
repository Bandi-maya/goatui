"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, cardShell, focusRing, useControllable } from "../lib/iot-utils";

export interface ThermostatDialPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Current room temperature. */
  current?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  mode?: "heat" | "cool" | "off";
}

/** A target temperature dial with an arc and plus and minus buttons. */
const ThermostatDialWorker = React.forwardRef<HTMLDivElement, ThermostatDialPropsWorker>(({ value, defaultValue = 21, onValueChange, current, min = 10, max = 30, step = 0.5, unit = "°C", mode = "heat", className, ...props }, ref) => {
  const [target, setTarget] = useControllable(value, defaultValue, onValueChange);
  const set = (n: number) => setTarget(clamp(Math.round(n / step) * step, min, max));
  const r = 52;
  const arc = 0.75 * 2 * Math.PI * r;
  const pct = (target - min) / (max - min);
  const btn = cn("grid size-11 place-items-center rounded-full border border-border bg-secondary text-lg font-bold text-secondary-foreground transition-transform active:scale-[0.94] disabled:opacity-40", focusRing);
  return (
    <div ref={ref} role="group" aria-label="Thermostat" className={cn(cardShell, "max-w-[260px] text-center", className)} {...props}>
      <div className="relative mx-auto size-40">
        <svg viewBox="0 0 120 120" className="size-full -rotate-[225deg]" aria-hidden="true">
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-secondary" strokeDasharray={`${arc} 999`} />
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className={cn("transition-[stroke-dasharray] duration-300 motion-reduce:transition-none", mode === "cool" ? "stroke-info" : mode === "heat" ? "stroke-warning" : "stroke-muted-foreground")} strokeDasharray={`${arc * pct} 999`} />
        </svg>
        <div className="absolute inset-0 grid place-content-center">
          <output aria-live="polite" className="text-3xl font-bold tabular-nums">{target.toFixed(step < 1 ? 1 : 0)}{unit}</output>
          <span className="text-xs capitalize text-muted-foreground">{mode === "off" ? "Off" : mode}</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" aria-label="Decrease temperature" disabled={target <= min} onClick={() => set(target - step)} className={btn}>−</button>
        {current !== undefined ? <span className="text-xs text-muted-foreground">Now {current}{unit}</span> : null}
        <button type="button" aria-label="Increase temperature" disabled={target >= max} onClick={() => set(target + step)} className={btn}>+</button>
      </div>
    </div>
  );
});
ThermostatDialWorker.displayName = "ThermostatDialWorker";

export { ThermostatDialWorker };
